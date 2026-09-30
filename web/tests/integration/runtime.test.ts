import { legacySnapshot } from '../helpers/legacy'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { catalog } from '@/data/catalog'
import { createDemoRuntime } from '@/app/create-demo-runtime'
import { createInitialState } from '@/data/create-initial-state'
import { STORAGE_KEY } from '@/infrastructure/storage/validated-storage'
import type { RawStorage } from '@/infrastructure/storage/validated-storage'
import type { StorageLease } from '@/infrastructure/storage/storage-lease'
import { decodeSnapshot } from '@/infrastructure/storage/migrations'
import { browserScheduler } from '@/simulation/create-runner'
import { SCHEMA_VERSION } from '@/domain/schemas'
import { selectPendingWork, selectVerification } from '@/domain/document-selectors'
import { contractConditions } from '@/domain/supply-selectors'
import { approved, production, quality, ship, receive, accept } from '../helpers/scenario'

function memoryStorage() {
  const values = new Map<string, string>()
  const storage: RawStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) },
    removeItem: key => { values.delete(key) },
  }
  return { values, storage }
}
let run = 0
const lease = (): StorageLease => ({ acquire: async () => 'writer', release() {} })
function runtime(storage: RawStorage | null, lock = lease()) {
  return createDemoRuntime({ catalog, storage, lease: lock, scheduler: browserScheduler,
    newRunId: () => 'run-' + ++run, now: () => '2026-09-29T10:00:00.000Z' })
}
function submit(r: ReturnType<typeof runtime>) {
  const versionId = 'version-spec-1-0'
  r.submit('actor-engineer', { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' })
  r.submit('actor-engineer', { kind: 'VERIFY_INTEGRITY', versionId, contentVariant: 'original' })
  const verificationId = Object.values(r.domain.getState().snapshot.entities.verifications)[0]!.id
  return r.submit('actor-engineer', { kind: 'SUBMIT_SPECIFICATION', versionId, verificationId, contentVariant: 'original', signatureFixture: 'valid' })
}
beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('P2 hydration / kayıt', () => {
  it('T35 hydration bitene kadar yazmaz ve işlem kabul etmez', async () => {
    const { storage, values } = memoryStorage()
    let release!: (value: 'writer') => void
    const r = runtime(storage, { acquire: () => new Promise(resolve => { release = resolve }), release() {} })
    const initializing = r.initialize()
    expect(submitBlocked(r)).toBe('denied')
    expect(values.size).toBe(0)
    release('writer'); await initializing
    expect(values.has(STORAGE_KEY)).toBe(true)
    r.dispose()
  })
  it.each(['{', '{"version":99,"state":{"snapshot":{}}}', '{"version":0,"state":{"snapshot":{}}}', '{"version":1,"state":{"snapshot":{}}}'])('T21/T22 bozuk veya desteklenmeyen kayıt korunur: %s', async raw => {
    const { storage, values } = memoryStorage()
    values.set(STORAGE_KEY, raw); values.set('unrelated', 'keep')
    const r = runtime(storage); await r.initialize()
    expect(r.status.getState().phase).toBe('recovery')
    expect(values.get(STORAGE_KEY)).toBe(raw)
    expect(submitBlocked(r)).toBe('denied')
    r.reset()
    expect(r.status.getState().phase).toBe('ready')
    expect(decodeSnapshot(values.get(STORAGE_KEY)!, catalog).ok).toBe(true)
    expect(values.get('unrelated')).toBe('keep')
    r.dispose()
  })
  it('T20 pending kaydı tekrar açınca timer yok; açık devam aynı tx ile kesinleşir', async () => {
    const { storage } = memoryStorage()
    const first = runtime(storage); await first.initialize(); submit(first)
    vi.advanceTimersByTime(650)
    const before = first.domain.getState().snapshot
    const txId = before.transactionIds[0]!
    first.dispose()
    const second = runtime(storage); await second.initialize()
    expect(second.domain.getState().snapshot.session.runId).toBe(before.session.runId)
    expect(second.domain.getState().snapshot.transactions[txId]!.resumeRequired).toBe(true)
    expect(second.runner.pendingTimers()).toBe(0)
    second.domain.getState().resume(txId)
    vi.advanceTimersByTime(4000)
    expect(second.domain.getState().snapshot.transactions[txId]!.phase).toBe('committed')
    expect(second.domain.getState().snapshot.blockIds).toHaveLength(1)
    second.dispose()
  })
  it('T23 kayıt okuma hatasında bellekten devam eder', async () => {
    const r = runtime({ getItem: () => { throw new Error('denied') }, setItem: vi.fn(), removeItem: vi.fn() })
    await r.initialize()
    expect(r.status.getState()).toMatchObject({ phase: 'ready', storage: 'memory', issue: 'read_unavailable' })
    submit(r); vi.advanceTimersByTime(4000)
    expect(r.domain.getState().snapshot.blockIds).toHaveLength(1)
    r.dispose()
  })
  it('T23 kota hatası başarılı iş sonucunu geri almaz ve tekrar yazmaz', async () => {
    const { storage } = memoryStorage()
    const r = runtime(storage); await r.initialize()
    let attempts = 0
    storage.setItem = () => { attempts++; const error = new Error('quota'); error.name = 'QuotaExceededError'; throw error }
    submit(r); vi.advanceTimersByTime(4000)
    expect(r.status.getState()).toMatchObject({ phase: 'ready', storage: 'memory', issue: 'write_quota' })
    expect(r.domain.getState().snapshot.blockIds).toHaveLength(1)
    expect(attempts).toBe(1)
    r.dispose()
  })
  it('Web Locks yoksa okunabilir kayıt yüklenir, kalıcı yazma yapılmaz', async () => {
    const { storage, values } = memoryStorage()
    const raw = JSON.stringify({ version: SCHEMA_VERSION, state: { snapshot: createInitialState('existing', '2026-09-29T10:00:00.000Z') } })
    values.set(STORAGE_KEY, raw)
    const r = runtime(storage, { acquire: async () => 'memory', release() {} }); await r.initialize()
    submit(r); vi.advanceTimersByTime(4000)
    expect(r.domain.getState().snapshot.blockIds).toHaveLength(1)
    expect(values.get(STORAGE_KEY)).toBe(raw)
    r.dispose()
  })
})
function submitBlocked(r: ReturnType<typeof runtime>) {
  return r.submit('actor-engineer', { kind: 'VERIFY_ACCESS', versionId: 'version-spec-1-0', purpose: 'read_document' }).kind
}

describe('P3 belge akışının ortak uygulama durumu', () => {
  it('bekleyen işleri sırayla aktarır; son commit iş emrini açar ve yeniden açılış sonucu korur', async () => {
    const { storage } = memoryStorage()
    const r = runtime(storage); await r.initialize()
    const versionId = 'version-spec-1-0'
    const state = () => r.domain.getState().snapshot
    const work = () => state().entities.workOrders['work-order-017']!
    expect(selectPendingWork(state(), catalog, 'actor-engineer')?.action.kind).toBe('submit')
    expect(selectPendingWork(state(), catalog, 'actor-reviewer')).toBeNull()
    submit(r)
    expect(selectPendingWork(state(), catalog, 'actor-engineer')?.pending?.phase).toBe('queued')
    r.presentation.getState().setActor('actor-authority')
    r.presentation.getState().setScenario('supply')
    vi.advanceTimersByTime(4000)
    expect(selectPendingWork(state(), catalog, 'actor-reviewer')?.action.kind).toBe('prime')
    expect(selectPendingWork(state(), catalog, 'actor-authority')).toBeNull()
    expect(work().status).toBe('awaiting_approval')
    for (const [actor, approvalStage] of [['actor-reviewer', 'prime'], ['actor-authority', 'authority']] as const) {
      r.submit(actor, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' })
      expect(r.submit(actor, { kind: 'APPROVE_SPECIFICATION', versionId, approvalStage, signatureFixture: 'valid' }).kind).toBe('queued')
      expect(work().status).toBe('awaiting_approval')
      vi.advanceTimersByTime(4000)
    }
    const completed = state()
    expect(work()).toMatchObject({ status: 'ready', approvedVersionId: versionId })
    expect(completed.entities.documents['doc-specification']!.effectiveVersionId).toBe(versionId)
    expect(completed.blockIds).toHaveLength(3)
    expect(Object.values(completed.entities.approvals)).toHaveLength(2)
    expect(Object.values(completed.entities.signatures).map(signature => [signature.actorId, signature.versionId, signature.ecdsaStatus, signature.mlDsaStatus])).toEqual([
      ['actor-engineer', versionId, 'valid', 'valid'], ['actor-reviewer', versionId, 'valid', 'valid'], ['actor-authority', versionId, 'valid', 'valid'],
    ])
    expect(selectVerification(completed, 'actor-engineer', versionId, 'original')?.integrityResult).toBe('valid')
    expect(selectPendingWork(completed, catalog, 'actor-authority')).toBeNull()
    expect(Object.values(completed.entities.lots)).toHaveLength(0)
    expect(Object.values(completed.entities.paymentRequests)).toHaveLength(0)
    r.dispose()
    const reopened = runtime(storage); await reopened.initialize()
    expect(reopened.domain.getState().snapshot).toEqual(completed)
    expect(reopened.runner.pendingTimers()).toBe(0)
    reopened.dispose()
  })
})

describe('P6 yeni sürüm yaşam döngüsü', () => {
  it('revizyon beklerken reload ve profil değişimi tek v1.1 oluşturur; eski erişimi taşımaz', async () => {
    const { storage, values } = memoryStorage()
    const first = runtime(storage); await first.initialize(); submit(first)
    vi.advanceTimersByTime(4000)
    const versionId = 'version-spec-1-0'
    first.submit('actor-reviewer', { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' })
    first.submit('actor-reviewer', { kind: 'REQUEST_REVISION', versionId, reason: 'Ölçüm noktası güncellensin.' })
    vi.advanceTimersByTime(4000)
    const command = { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: versionId } as const
    first.submit('actor-engineer', command)
    vi.advanceTimersByTime(650)
    const before = first.domain.getState().snapshot, txId = before.transactionIds.at(-1)!
    first.dispose()
    const second = runtime(storage); await second.initialize()
    second.presentation.getState().setActor('actor-engineer-backup')
    const pending = second.domain.getState().snapshot
    expect(selectPendingWork(pending, catalog, 'actor-engineer-backup')).toMatchObject({ action: { kind: 'revise' }, pending: { id: txId, resumeRequired: true } })
    expect(pending.entities.documents['doc-specification']!.versionIds).toHaveLength(1)
    vi.advanceTimersByTime(4000)
    expect(second.domain.getState().snapshot.entities.documents['doc-specification']!.versionIds).toHaveLength(1)
    second.domain.getState().resume(txId)
    vi.advanceTimersByTime(4000)
    const done = second.domain.getState().snapshot
    const newId = done.entities.documents['doc-specification']!.candidateVersionId
    expect(done.entities.documents['doc-specification']!.versionIds).toHaveLength(2)
    expect(done.entities.versions[newId]).toMatchObject({ versionLabel: '1.1', previousVersionId: versionId, reviewStatus: 'draft' })
    expect(done.transactions[txId]!.actorContext.actorId).toBe('actor-engineer')
    expect(Object.values(done.entities.accessChecks).some(item => item.versionId === newId)).toBe(false)
    expect(selectPendingWork(done, catalog, 'actor-engineer-backup')?.action.kind).toBe('submit')
    expect(second.submit('actor-engineer', command).kind).toBe('existing')
    expect(decodeSnapshot(values.get(STORAGE_KEY)!, catalog)).toMatchObject({ ok: true, snapshot: done })
    second.dispose()
  })
})

describe('P4 kayıt dönüşümü ve kabul yaşam döngüsü', () => {
  it('v1 P3 kaydından devam eder; pending kabul reload sonrası aynı işlemle tek tetikleme kaydı oluşturur', async () => {
    const { storage, values } = memoryStorage()
    const p3 = approved()
    values.set(STORAGE_KEY, JSON.stringify({ version: 1, state: { snapshot: legacySnapshot(p3, 1) } }))
    const first = runtime(storage); await first.initialize()
    expect(first.status.getState().phase).toBe('ready')
    expect(first.domain.getState().snapshot.blockIds).toEqual(p3.blockIds)
    for (const command of [production, quality, ship, receive]) {
      expect(first.submit(command.kind === 'RECEIVE_DELIVERY' ? 'actor-reviewer' : 'actor-engineer', command).kind).toBe('queued')
      vi.advanceTimersByTime(4000)
    }
    expect(contractConditions(first.domain.getState().snapshot).map(item => item.complete)).toEqual([true, true, false])
    first.submit('actor-reviewer', accept)
    vi.advanceTimersByTime(650)
    const txId = first.domain.getState().snapshot.transactionIds.at(-1)!
    first.dispose()
    const second = runtime(storage); await second.initialize()
    expect(second.domain.getState().snapshot.transactions[txId]!.resumeRequired).toBe(true)
    expect(Object.values(second.domain.getState().snapshot.entities.paymentRequests)).toHaveLength(0)
    expect(Object.keys(second.domain.getState().snapshot.proofBatches)).toHaveLength(7)
    second.presentation.getState().setActor('actor-authority')
    second.presentation.getState().setScenario('contract')
    second.domain.getState().resume(txId)
    vi.advanceTimersByTime(4000)
    const done = second.domain.getState().snapshot
    expect(done.blockIds).toHaveLength(8)
    expect(Object.keys(done.proofBatches)).toHaveLength(8)
    expect(done.proofBatches[done.blocks[done.transactions[txId]!.blockId!]!.proofBatchId]!.eventIds).toHaveLength(2)
    expect(done.transactions[txId]!.actorContext.actorId).toBe('actor-reviewer')
    expect(Object.values(done.entities.paymentRequests)).toHaveLength(1)
    expect(Object.values(done.entities.paymentRequests)[0]!.status).toBe('triggered')
    expect(contractConditions(done).map(item => item.complete)).toEqual([true, true, true])
    expect(decodeSnapshot(values.get(STORAGE_KEY)!, catalog)).toMatchObject({ ok: true, snapshot: done })
    second.reset()
    vi.advanceTimersByTime(10000)
    const fresh = second.domain.getState().snapshot
    expect(Object.values(fresh.entities.documents)).toHaveLength(2)
    expect(Object.values(fresh.entities.lots)).toHaveLength(0)
    expect(Object.values(fresh.entities.paymentRequests)).toHaveLength(0)
    expect(fresh.proofBatches).toEqual({})
    expect(contractConditions(fresh).every(item => !item.complete)).toBe(true)
    second.dispose()
  })
})

describe('P2 yürütücü yaşam döngüsü ve sekmeler', () => {
  it('T15 rol ve senaryo değişimi bekleyen işlemi ve sahibini değiştirmez', async () => {
    const r = runtime(memoryStorage().storage); await r.initialize(); submit(r)
    r.presentation.getState().setActor('actor-authority')
    r.presentation.getState().setScenario('contract')
    vi.advanceTimersByTime(4000)
    const s = r.domain.getState().snapshot
    expect(s.auditEvents[s.eventIds.at(-1)!]!.actorId).toBe('actor-engineer')
    expect(s.transactions[s.transactionIds[0]!]!.actorContext.actorId).toBe('actor-engineer')
    expect(s.entities.versions['version-spec-1-0']!.reviewStatus).toBe('awaiting_prime')
    r.dispose()
  })
  it('T19 reset eski timerı iptal eder, bağımsız seed ve varsayılan seçimler kurar', async () => {
    const { storage } = memoryStorage(); const r = runtime(storage); await r.initialize(); submit(r)
    const old = r.domain.getState().snapshot
    r.presentation.getState().setActor('actor-authority'); r.presentation.getState().setScenario('supply')
    r.reset()
    vi.advanceTimersByTime(10000)
    const fresh = r.domain.getState().snapshot
    expect(fresh.session.runId).not.toBe(old.session.runId)
    expect(fresh.eventIds).toHaveLength(0)
    expect(fresh.transactionIds).toHaveLength(0)
    expect(r.presentation.getState().selectedActorId).toBe('actor-engineer')
    r.domain.getState().advance(old.session.runId, old.transactionIds[0]!, 'queued')
    expect(r.domain.getState().snapshot).toBe(fresh)
    r.dispose()
  })
  it('T25 çift start çift timer üretmez; görünmezken durur; dispose temizler', async () => {
    const { storage } = memoryStorage(); const r = runtime(storage)
    await Promise.all([r.initialize(), r.initialize()])
    submit(r); r.runner.start(); r.runner.start()
    expect(r.runner.pendingTimers()).toBe(1)
    r.runner.setVisible(false); vi.advanceTimersByTime(5000)
    expect(r.domain.getState().snapshot.blockIds).toHaveLength(0)
    r.runner.setVisible(true); vi.advanceTimersByTime(4000)
    expect(r.domain.getState().snapshot.blockIds).toHaveLength(1)
    r.dispose()
    expect(r.runner.pendingTimers()).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
  })
  it('T24 ikinci sekme yazamaz; devirde diskteki en yeni durum tekrar okunur', async () => {
    const { storage, values } = memoryStorage()
    let owner: string | null = null
    const lockFor = (name: string): StorageLease => ({
      acquire: async () => { if (owner && owner !== name) return 'readonly'; owner = name; return 'writer' },
      release: () => { if (owner === name) owner = null },
    })
    const first = runtime(storage, lockFor('first')); const second = runtime(storage, lockFor('second'))
    await first.initialize(); await second.initialize()
    const raw = values.get(STORAGE_KEY)
    expect(second.status.getState().phase).toBe('readonly')
    expect(submitBlocked(second)).toBe('denied')
    expect(second.reset()).toBe(false)
    expect(values.get(STORAGE_KEY)).toBe(raw)
    submit(first); vi.advanceTimersByTime(4000)
    const last = first.domain.getState().snapshot
    first.dispose(); await second.initialize()
    expect(second.status.getState().phase).toBe('ready')
    expect(second.domain.getState().snapshot).toEqual(last)
    expect(second.runner.pendingTimers()).toBe(0)
    second.dispose()
  })
})
