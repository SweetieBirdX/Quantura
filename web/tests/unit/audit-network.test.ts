import { describe, expect, it } from 'vitest'
import { catalog } from '@/data/catalog'
import type { AuditEvent, Snapshot } from '@/domain/schemas'
import { SCHEMA_VERSION } from '@/domain/schemas'
import { createProofBatch, foldProof, verifyAuditProof } from '@/domain/audit-proof'
import { eventTargets, filterEvents, visibleEvents, visibleTransactions, eventReason } from '@/domain/audit-selectors'
import { networkProgress } from '@/domain/network-selectors'
import { advanceTransaction, resumeTransaction, suspendPending } from '@/domain/engine'
import { validateSnapshot } from '@/domain/validate-snapshot'
import { decodeSnapshot } from '@/infrastructure/storage/migrations'
import { routes } from '@/app/routes'
import { recordRoute } from '@/app/record-routes'
import { legacySnapshot, legacySnapshotV3 } from '../helpers/legacy'
import { seed, apply, run, finish, approved, received, accept, production, firstDelivery } from '../helpers/scenario'

const complete = () => run(received(), accept, 'actor-reviewer')
describe('P5 Merkle kayıt ilişkileri', () => {
  it.each([1, 2, 3, 5])('%i yapraklı ağaçta tüm yollar aynı köke çıkar; tek sayıda son yaprak eşlenir', count => {
    const events: AuditEvent[] = Array.from({ length: count }, (_, i) => ({ id: 'event-' + i, runId: 'run', sequence: i + 1, at: '2026-09-29T10:00:00.000Z', kind: 'production_completed', actorId: 'actor-engineer', targetId: 'lot-017', outcome: 'success', reasonCode: null, transactionId: 'tx', ledgerStatus: 'local', blockId: null, batchId: null }))
    const batch = createProofBatch(events, 'block')
    events.forEach((event, i) => expect(foldProof(batch.leafRefs[i]!, batch.pathsByEventId[event.id]!)).toBe(batch.rootRef))
    expect(createProofBatch(events, 'block')).toEqual(batch)
    if (count === 1) expect(batch.pathsByEventId[events[0]!.id]).toEqual([])
    if (count > 1 && count % 2) expect(batch.pathsByEventId[events.at(-1)!.id]![0]).toEqual({ side: 'right', siblingRef: batch.leafRefs.at(-1) })
    if (count > 1) expect(createProofBatch([...events].reverse(), 'block').rootRef).not.toBe(batch.rootRef)
  })
  it('T27 yalnız kesinleşen olaylar gruptadır; doğrulama salt okumadır', () => {
    const state = complete(), before = structuredClone(state)
    expect(Object.keys(state.proofBatches)).toHaveLength(8)
    for (const event of Object.values(state.auditEvents)) expect(verifyAuditProof(state, event.id)).toBe(event.ledgerStatus === 'anchored' ? 'valid' : 'local')
    const last = state.blocks[state.blockIds.at(-1)!]!
    expect(state.proofBatches[last.proofBatchId]!.eventIds.map(id => state.auditEvents[id]!.kind)).toEqual(['delivery_accepted', 'payment_requested'])
    expect(state).toEqual(before)
    expect(validateSnapshot(state, catalog).ok).toBe(true)
  })
  it.each(['root', 'leaf', 'side', 'sibling', 'order', 'event', 'block', 'orphan', 'duplicate', 'local-anchor'] as const)('bozuk %s hydration sırasında reddedilir', mutation => {
    const state = complete()
    const block = state.blocks[state.blockIds.at(-1)!]!, batch = state.proofBatches[block.proofBatchId]!, id = batch.eventIds[0]!
    if (mutation === 'root') batch.rootRef = 'wrong'
    if (mutation === 'leaf') batch.leafRefs[0] = 'wrong'
    if (mutation === 'side') batch.pathsByEventId[id]![0]!.side = 'left'
    if (mutation === 'sibling') batch.pathsByEventId[id]![0]!.siblingRef = 'wrong'
    if (mutation === 'order') batch.eventIds.reverse()
    if (mutation === 'event') state.auditEvents[id]!.outcome = 'denied'
    if (mutation === 'block') batch.anchorBlockId = state.blockIds[0]!
    if (mutation === 'orphan') state.proofBatches.extra = { ...batch, id: 'extra' }
    if (mutation === 'duplicate') batch.eventIds.push(id)
    if (mutation === 'local-anchor') Object.values(state.auditEvents).find(event => event.ledgerStatus === 'local')!.batchId = batch.id
    expect(validateSnapshot(state, catalog).ok).toBe(false)
    expect(decodeSnapshot(JSON.stringify({ version: SCHEMA_VERSION, state: { snapshot: state } }), catalog)).toEqual({ ok: false, reason: 'corrupt' })
  })
  it('v2 → v4 tamamlanmış tetikleme kaydı ve pending işlemi korur; eski bozuk bağları onarmaz', () => {
    for (const state of [complete(), apply(approved(), production).snapshot]) {
      const raw = { version: 2, state: { snapshot: legacySnapshot(state) } }
      expect(decodeSnapshot(JSON.stringify(raw), catalog)).toEqual({ ok: true, snapshot: state })
      const first = state.blockIds[0]!
      raw.state.snapshot.blocks[first]!.committedEventIds = ['missing']
      expect(decodeSnapshot(JSON.stringify(raw), catalog)).toEqual({ ok: false, reason: 'corrupt' })
    }
  })
  it('v3 → v4 yalnız finans bekleme durumunu dönüştürür; geçmişi, kanıtları ve pending kabulü korur', () => {
    for (const state of [seed(), apply(received(), accept, 'actor-reviewer').snapshot, complete()]) {
      const legacy = legacySnapshotV3(state), before = structuredClone(legacy)
      const result = decodeSnapshot(JSON.stringify({ version: 3, state: { snapshot: legacy } }), catalog)
      expect(result).toEqual({ ok: true, snapshot: state })
      expect(legacy).toEqual(before)
      if (!result.ok) throw new Error('Dönüşüm başarısız')
      expect(result.snapshot.auditEvents).toEqual(legacy.auditEvents)
      expect(result.snapshot.blocks).toEqual(legacy.blocks)
      expect(result.snapshot.proofBatches).toEqual(legacy.proofBatches)
      expect(result.snapshot.session).toEqual(legacy.session)
      expect(decodeSnapshot(JSON.stringify({ version: SCHEMA_VERSION, state: { snapshot: result.snapshot } }), catalog)).toEqual(result)
      if (state.transactions[state.transactionIds.at(-1)!]?.phase === 'queued') {
        const suspended = suspendPending(result.snapshot), txId = suspended.transactionIds.at(-1)!
        expect(finish(suspended)).toEqual(suspended)
        expect(suspended.entities.paymentRequests).toEqual({})
        const done = finish(resumeTransaction(suspended, txId))
        expect(Object.values(done.entities.paymentRequests)).toHaveLength(1)
        expect(Object.values(done.entities.paymentRequests)[0]!.status).toBe('triggered')
        expect(apply(done, accept, 'actor-reviewer').snapshot).toBe(done)
        expect(done.blockIds).toHaveLength(8)
      }
    }
  })
  it.each(['root', 'event', 'payment-link', 'status'] as const)('v3 dönüşümü bozuk %s kaydını onarmaz', fault => {
    const legacy = legacySnapshotV3(complete())
    const payment = Object.values(legacy.entities.paymentRequests)[0]!
    if (fault === 'root') Object.values(legacy.proofBatches)[0]!.rootRef = 'wrong'
    if (fault === 'event') legacy.auditEvents[legacy.eventIds.at(-1)!]!.kind = 'payment_paid'
    if (fault === 'payment-link') payment.acceptanceDecisionId = 'missing'
    if (fault === 'status') payment.status = 'paid'
    expect(decodeSnapshot(JSON.stringify({ version: 3, state: { snapshot: legacy } }), catalog)).toEqual({ ok: false, reason: 'corrupt' })
  })
  it.each(['awaiting_finance', 'paid'])('güncel şema %s ödeme durumunu kabul etmez', status => {
    const state = complete(), payment = Object.values(state.entities.paymentRequests)[0]!
    const changed = { ...state, entities: { ...state.entities, paymentRequests: { [payment.id]: { ...payment, status } } } }
    expect(decodeSnapshot(JSON.stringify({ version: SCHEMA_VERSION, state: { snapshot: changed } }), catalog)).toEqual({ ok: false, reason: 'corrupt' })
  })
  it('boş/tekrarlı grup ve bilinmeyen olay geçerli kanıt değildir', () => {
    expect(() => createProofBatch([], 'block')).toThrow()
    const state = complete(), event = state.auditEvents[state.eventIds[0]!]!
    expect(() => createProofBatch([event, event], 'block')).toThrow()
    expect(verifyAuditProof(state, 'missing')).toBe('invalid')
  })
})
describe('P5 denetim kapsamı ve bağlantıları', () => {
  it('T26 kabul, ödeme, belge, parti, sözleşme ve ağ aynı kimlikleri kullanır', () => {
    const state = complete(), event = state.auditEvents[state.eventIds.at(-1)!]!
    expect(eventTargets(state, event)).toEqual(expect.arrayContaining(['lot-017', 'contract-k17', firstDelivery, 'version-spec-1-0', event.targetId]))
    expect(recordRoute(state, event.targetId).href).toBe(routes.contract())
    expect(routes.networkTransaction(event.transactionId!)).toContain(encodeURIComponent(event.transactionId!))
    expect(filterEvents(state, catalog, 'actor-auditor', { target: 'lot-017' }).map(e => e.kind)).toEqual(expect.arrayContaining(['access_granted', 'specification_submitted', 'production_completed', 'delivery_accepted', 'payment_requested']))
    expect(filterEvents(state, catalog, 'actor-auditor', { query: event.transactionId! })).toHaveLength(2)
    expect(filterEvents(state, catalog, 'actor-auditor', { target: 'missing' })).toHaveLength(0)
  })
  it('ret kararı gerekçesi ve eski sürüm bağı korunur; yeni üretim v1.0 filtresine girmez', () => {
    const state = run(approved(true), production)
    const revision = Object.values(state.auditEvents).find(event => event.kind === 'revision_requested')!
    expect(eventReason(state, revision)).toBe('Ölçüm noktası düzeltilmeli.')
    expect(filterEvents(state, catalog, 'actor-auditor', { target: 'version-spec-1-0' }).some(event => event.kind === 'production_completed')).toBe(false)
    expect(filterEvents(state, catalog, 'actor-auditor', { target: 'lot-017' }).some(event => event.id === revision.id)).toBe(false)
  })
  it('profil değişimi/iptal olay, işlem ve kimlik aramasında görünürlüğü daraltır', () => {
    const state = complete()
    const denied = apply(state, { kind: 'VERIFY_ACCESS', versionId: 'version-spec-1-0', purpose: 'read_document' }, 'actor-outsider').snapshot
    expect(visibleEvents(denied, catalog, 'actor-outsider')).toHaveLength(1)
    expect(visibleTransactions(denied, catalog, 'actor-outsider')).toHaveLength(0)
    expect(filterEvents(denied, catalog, 'actor-outsider', { query: 'actor-reviewer' })).toHaveLength(0)
    state.entities.credentials['credential-actor-auditor']!.revokedAt = '2026-09-29T10:00:00.000Z'
    expect(visibleEvents(state, catalog, 'actor-auditor')).toHaveLength(0)
    expect(filterEvents(denied, catalog, 'actor-auditor', { outcome: 'denied', ledger: 'local' })).toHaveLength(1)
    expect(filterEvents(denied, catalog, 'actor-auditor', { organization: 'org-prime' }).every(event => event.actorId === 'actor-reviewer')).toBe(true)
  })
  it('teslim reddi kaydı kanıtlanır ama ödeme/kabul oluşturmaz', () => {
    const state = run(received(), { kind: 'REJECT_DELIVERY', deliveryId: firstDelivery, reason: 'Etiket bilgisi eksik.', signatureFixture: 'valid' }, 'actor-reviewer')
    const event = state.auditEvents[state.eventIds.at(-1)!]!
    expect(verifyAuditProof(state, event.id)).toBe('valid')
    expect(eventReason(state, event)).toBe('Etiket bilgisi eksik.')
    expect(state.entities.paymentRequests).toEqual({})
  })
})
describe('P5 ağ fazı ve kesinleşme', () => {
  it('T16 ağ beklerken kanıt/blok oluşmaz; devam aynı işlemi bir kez kesinleştirir', () => {
    let state = apply(approved(), production).snapshot
    const txId = state.transactionIds.at(-1)!, blockCount = state.blockIds.length
    state.networkAvailability['org-subcontractor'] = false
    state = advanceTransaction(state, catalog, state.session.runId, txId, 'queued')
    expect(networkProgress(state, state.transactions[txId]!)).toMatchObject({ paused: true, moving: false, blocked: ['org-subcontractor'] })
    expect(Object.keys(state.proofBatches)).toHaveLength(blockCount)
    state.networkAvailability['org-subcontractor'] = true
    expect(finish(state)).toEqual(state)
    state = suspendPending(state)
    state = resumeTransaction(state, txId)
    expect(networkProgress(state, state.transactions[txId]!)).toMatchObject({ paused: false, moving: true, index: 1 })
    state = finish(state, txId)
    expect(Object.keys(state.proofBatches)).toHaveLength(blockCount + 1)
    expect(networkProgress(state, state.transactions[txId]!).steps.every(step => step.status === 'done')).toBe(true)
    expect(finish(state, txId)).toEqual(state)
    expect(validateSnapshot(state, catalog).ok).toBe(true)
  })
  it('gerekli düğümler iş kararıyla ayrılır; ilgisiz kurum kesintisi ilerlemeyi durdurmaz', () => {
    const state = apply(approved(), production).snapshot
    state.networkAvailability['org-authority'] = false
    const tx = state.transactions[state.transactionIds.at(-1)!]!
    expect(networkProgress(state, tx).required).toEqual(['org-subcontractor', 'org-prime', 'orderer'])
    expect(networkProgress(state, tx).blocked).toEqual([])
    expect(finish(state).transactions[tx.id]!.phase).toBe('committed')
    const authorityTx = Object.values(state.transactions).find(item => item.command.kind === 'APPROVE_SPECIFICATION')!
    expect(networkProgress(state, authorityTx).required).toEqual(['org-prime', 'org-authority', 'orderer'])
  })
  it('başlangıç ve reset kanıt içermez; salt okunur seçim state değiştirmez', () => {
    const state: Snapshot = seed(), before = structuredClone(state)
    expect(state.proofBatches).toEqual({})
    expect(filterEvents(state, catalog, 'actor-auditor', {})).toEqual([])
    expect(visibleTransactions(state, catalog, 'actor-engineer')).toEqual([])
    expect(state).toEqual(before)
  })
})
