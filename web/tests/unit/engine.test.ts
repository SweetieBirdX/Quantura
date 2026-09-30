import { describe, expect, it } from 'vitest'
import { catalog } from '@/data/catalog'
import { createInitialState } from '@/data/create-initial-state'
import { advanceTransaction, resumeTransaction, submitCommand, suspendPending } from '@/domain/engine'
import { validateSnapshot } from '@/domain/validate-snapshot'
import { evaluatePermission } from '@/domain/permissions'
import type { Snapshot, Command, SignatureFixture } from '@/domain/schemas'
import type { ActorId } from '@/domain/catalog-schema'

const versionId = 'version-spec-1-0'
const engineer = 'actor-engineer'
const startAt = '2026-09-29T09:00:00.000Z'
const seed = () => createInitialState('run-test', startAt)
function apply(s: Snapshot, input: Command, actor: ActorId = engineer) { return submitCommand(s, catalog, actor, input) }
function access(s: Snapshot, actor: ActorId = engineer) { return apply(s, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' }, actor).snapshot }
function prepared() {
  const s = apply(access(seed()), { kind: 'VERIFY_INTEGRITY', versionId, contentVariant: 'original' }).snapshot
  const verificationId = Object.values(s.entities.verifications)[0]!.id
  const input: Command = { kind: 'SUBMIT_SPECIFICATION', versionId, verificationId, contentVariant: 'original', signatureFixture: 'valid' }
  return { s, input }
}
function queued() { const { s, input } = prepared(); return { s: apply(s, input).snapshot, input } }
function finish(s: Snapshot, txId = s.transactionIds.at(-1)!) {
  for (let i = 0; i < 6; i++) s = advanceTransaction(s, catalog, s.session.runId, txId, s.transactions[txId]!.phase)
  return s
}

describe('P2 seed / doğrulama', () => {
  it.each(['missing_signature', 'signature_actor', 'block_event', 'duplicate_event', 'access_event'] as const)('T21 geçerli JSON içindeki bozuk %s bağını kabul etmez', kind => {
    const s = finish(queued().s)
    const tx = s.transactions[s.transactionIds[0]!]!
    if (kind === 'missing_signature') tx.signatureBundleId = null
    if (kind === 'signature_actor') s.entities.signatures[tx.signatureBundleId!]!.actorId = 'actor-reviewer'
    if (kind === 'block_event') s.blocks[s.blockIds[0]!]!.committedEventIds = [s.eventIds[0]!]
    if (kind === 'duplicate_event') s.eventIds.push(s.eventIds[0]!)
    if (kind === 'access_event') Object.values(s.entities.accessChecks)[0]!.eventId = s.eventIds[1]!
    expect(validateSnapshot(s, catalog).ok).toBe(false)
  })
  it('T01 bağımsız, bekleyen seed üretir', () => {
    const a = seed(); const b = seed()
    a.networkAvailability.orderer = false
    expect(b.networkAvailability.orderer).toBe(true)
    expect(b.entities.versions[versionId]!.reviewStatus).toBe('draft')
    expect(b.entities.workOrders['work-order-017']!.status).toBe('awaiting_approval')
    expect(Object.keys(b.entities.lots)).toHaveLength(0)
    expect(Object.keys(b.entities.paymentRequests)).toHaveLength(0)
    expect(validateSnapshot(b, catalog).ok).toBe(true)
  })
  it.each(['version', 'project', 'counter', 'extra'] as const)('bozuk %s ilişkisini reddeder', kind => {
    const s = seed()
    if (kind === 'version') s.entities.documents['doc-specification']!.candidateVersionId = 'unknown'
    if (kind === 'project') s.entities.credentials['credential-actor-engineer']!.projectId = 'other'
    if (kind === 'counter') { s.session.nextIdSequence = 0 }
    const input = kind === 'extra' ? { ...s, doAnything: true } : s
    expect(validateSnapshot(input, catalog).ok).toBe(false)
  })
  it('tanınmayan komut veya başarı bayrağı iş durumunu değiştirmez', () => {
    const s = seed()
    for (const input of [{ kind: 'MAGIC' }, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document', success: true }]) {
      expect(submitCommand(s, catalog, engineer, input).snapshot).toBe(s)
    }
  })
})

describe('P2 yetki ve bağlam', () => {
  it.each([
    ['issuerOrgId', 'unknown', 'ISSUER_UNKNOWN'], ['projectId', 'other', 'PROJECT_MISMATCH'],
    ['validUntil', '2025-01-01T00:00:00.000Z', 'CREDENTIAL_EXPIRED'],
    ['validFrom', '2027-01-01T00:00:00.000Z', 'CREDENTIAL_EXPIRED'],
    ['revokedAt', startAt, 'CREDENTIAL_REVOKED'],
  ] as const)('T04 %s kontrolünü uygular', (field, value, code) => {
    const s = seed(); s.entities.credentials['credential-actor-engineer']![field] = value
    expect(evaluatePermission(s, catalog, engineer, 'read_document')).toEqual({ ok: false, code })
  })
  it('T04 denetçi ve misafir belge içeriğine erişemez', () => {
    expect(evaluatePermission(seed(), catalog, 'actor-auditor', 'read_document').ok).toBe(false)
    const s = seed()
    const result = apply(s, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' }, 'actor-outsider')
    expect(result.result.kind).toBe('denied')
    expect(result.snapshot.entities).toEqual(s.entities)
    expect(result.snapshot.auditEvents[result.snapshot.eventIds[0]!]!.blockId).toBeNull()
  })
  it('bütünlük doğrulaması erişim kaydı olmadan yapılamaz', () => {
    expect(apply(seed(), { kind: 'VERIFY_INTEGRITY', versionId, contentVariant: 'original' }).result).toMatchObject({ kind: 'denied', code: 'ACCESS_REQUIRED' })
  })
  it('başka aktörün başarılı bütünlük kaydı gönderimde kullanılamaz', () => {
    const { s, input } = prepared()
    const other = access(s, 'actor-engineer-backup')
    expect(apply(other, input, 'actor-engineer-backup').result).toMatchObject({ kind: 'denied', code: 'INTEGRITY_REQUIRED' })
  })
  it('T06 original sonucu değiştirilmiş içeriğe taşınamaz', () => {
    const { s, input } = prepared()
    expect(apply(s, { ...input, contentVariant: 'tampered' } as Command).result).toMatchObject({ kind: 'denied', code: 'INTEGRITY_REQUIRED' })
  })
  it.each(['missing_ecdsa', 'invalid_ecdsa', 'missing_pq', 'invalid_pq'] satisfies SignatureFixture[])('T07 %s gönderimi engeller', signatureFixture => {
    const { s, input } = prepared()
    const result = apply(s, { ...input, signatureFixture } as Command)
    expect(result.result).toMatchObject({ kind: 'denied', code: 'SIGNATURE_INVALID' })
    expect(result.snapshot.transactionIds).toHaveLength(0)
    expect(result.snapshot.entities.versions[versionId]!.reviewStatus).toBe('draft')
  })
})

describe('P2 kesinleşme ve tekilleştirme', () => {
  it('revizyon geçmişi korur; yeni sürüm eski erişim ve doğrulamayla gönderilemez', () => {
    let s = access(finish(queued().s), 'actor-reviewer')
    s = finish(apply(s, { kind: 'REQUEST_REVISION', versionId, reason: 'Teknik ölçüt güncellenmeli.' }, 'actor-reviewer').snapshot)
    s = finish(apply(s, { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: versionId }).snapshot)
    const doc = s.entities.documents['doc-specification']!
    expect(doc.versionIds).toHaveLength(2)
    expect(s.entities.versions[versionId]!.reviewStatus).toBe('revision_requested')
    expect(s.entities.versions[doc.candidateVersionId]!.reviewStatus).toBe('draft')
    expect(apply(s, { kind: 'VERIFY_INTEGRITY', versionId: doc.candidateVersionId, contentVariant: 'original' }).result).toMatchObject({ code: 'ACCESS_REQUIRED' })
    expect(apply(s, { kind: 'VERIFY_INTEGRITY', versionId, contentVariant: 'original' }).result).toMatchObject({ code: 'STALE_VERSION' })
    expect(validateSnapshot(s, catalog).ok).toBe(true)
  })
  it('T08 commit öncesi iş sonucu değişmez; son adım bir olay ve blok üretir', () => {
    let { s } = queued(); const txId = s.transactionIds[0]!
    for (const phase of ['queued', 'validating', 'endorsed', 'ordered'] as const) {
      s = advanceTransaction(s, catalog, s.session.runId, txId, phase)
      expect(s.entities.versions[versionId]!.reviewStatus).toBe('draft')
      expect(s.blockIds).toHaveLength(0)
    }
    s = advanceTransaction(s, catalog, s.session.runId, txId, 'committing')
    expect(s.entities.versions[versionId]!.reviewStatus).toBe('awaiting_prime')
    expect(s.blockIds).toHaveLength(1)
    expect(s.eventIds).toHaveLength(3)
    expect(s.auditEvents[s.eventIds[0]!]!.ledgerStatus).toBe('local')
    expect(validateSnapshot(s, catalog)).toMatchObject({ ok: true })
  })
  it('T14 çift tıklama ve commit sonrası tekrar aynı işlemi döndürür', () => {
    const { s, input } = queued()
    const duplicate = apply(s, input)
    expect(duplicate.snapshot).toBe(s)
    expect(duplicate.result.kind).toBe('existing')
    const done = finish(s)
    expect(apply(done, input).snapshot).toBe(done)
    expect(done.transactionIds).toHaveLength(1)
    expect(finish(done)).toBe(done)
  })
  it('T15 seçim değil yakalanan aktör işlemin sahibidir', () => {
    const { s } = queued()
    const done = finish(s)
    expect(done.transactions[done.transactionIds[0]!]!.actorContext.actorId).toBe(engineer)
    expect(done.auditEvents[done.eventIds.at(-1)!]!.actorId).toBe(engineer)
  })
  it('T09 onay sırası korunur ve son onay iş emrini açar', () => {
    let s = access(finish(queued().s), 'actor-authority')
    const early = apply(s, { kind: 'APPROVE_SPECIFICATION', versionId, approvalStage: 'authority', signatureFixture: 'valid' }, 'actor-authority')
    expect(early.result.kind).toBe('denied')
    s = access(s, 'actor-reviewer')
    s = finish(apply(s, { kind: 'APPROVE_SPECIFICATION', versionId, approvalStage: 'prime', signatureFixture: 'valid' }, 'actor-reviewer').snapshot)
    s = finish(apply(s, { kind: 'APPROVE_SPECIFICATION', versionId, approvalStage: 'authority', signatureFixture: 'valid' }, 'actor-authority').snapshot)
    expect(s.entities.workOrders['work-order-017']!.status).toBe('ready')
    expect(s.entities.documents['doc-specification']!.effectiveVersionId).toBe(versionId)
    expect(validateSnapshot(s, catalog).ok).toBe(true)
  })
  it('T36 çatışan karar kaynak rezervasyonuna takılır', () => {
    let s = access(finish(queued().s), 'actor-reviewer')
    s = apply(s, { kind: 'APPROVE_SPECIFICATION', versionId, approvalStage: 'prime', signatureFixture: 'valid' }, 'actor-reviewer').snapshot
    const result = apply(s, { kind: 'REQUEST_REVISION', versionId, reason: 'Teknik ölçüt eksik.' }, 'actor-reviewer')
    expect(result.result).toMatchObject({ kind: 'denied', code: 'RESOURCE_BUSY' })
    expect(result.snapshot).toBe(s)
  })
  it('T19 eski runId ve beklenmeyen faz etkisizdir', () => {
    const { s } = queued(); const id = s.transactionIds[0]!
    expect(advanceTransaction(s, catalog, 'old-run', id, 'queued')).toBe(s)
    expect(advanceTransaction(s, catalog, s.session.runId, id, 'committing')).toBe(s)
  })
})

describe('P2 kesinti ve devam', () => {
  it('T16 kesinti bekletir; ağ dönüşü kendi başına commit etmez', () => {
    let { s } = queued(); const id = s.transactionIds[0]!
    s.networkAvailability.orderer = false
    s = advanceTransaction(s, catalog, s.session.runId, id, 'queued')
    expect(s.transactions[id]!.phase).toBe('waiting_network')
    s.networkAvailability.orderer = true
    expect(finish(s)).toBe(s)
    s = finish(resumeTransaction(s, id))
    expect(s.transactions[id]!.phase).toBe('committed')
    expect(s.blockIds).toHaveLength(1)
  })
  it('T17 belge beklerken bağımsız iptal kesinleşir, eski işlem reddedilir', () => {
    let { s } = queued(); const id = s.transactionIds[0]!
    s.networkAvailability['org-subcontractor'] = false
    s = advanceTransaction(s, catalog, s.session.runId, id, 'queued')
    s = apply(s, { kind: 'REVOKE_CREDENTIAL', credentialId: 'credential-actor-engineer', reason: 'Görev değişikliği.' }, 'actor-authority').snapshot
    s = finish(s)
    expect(s.entities.credentials['credential-actor-engineer']!.revokedAt).not.toBeNull()
    s.networkAvailability['org-subcontractor'] = true
    s = finish(resumeTransaction(s, id), id)
    expect(s.transactions[id]!.failureCode).toBe('CREDENTIAL_REVOKED')
    expect(s.entities.versions[versionId]!.reviewStatus).toBe('draft')
    expect(s.blockIds).toHaveLength(1)
    expect(validateSnapshot(s, catalog).ok).toBe(true)
  })
  it('T18 tam kesintide iptal de bekler', () => {
    let s = apply(seed(), { kind: 'REVOKE_CREDENTIAL', credentialId: 'credential-actor-engineer', reason: 'Görev değişikliği.' }, 'actor-authority').snapshot
    s.networkAvailability.orderer = false
    s = finish(s)
    expect(s.entities.credentials['credential-actor-engineer']!.revokedAt).toBeNull()
    expect(s.blockIds).toHaveLength(0)
  })
  it('T20 yenilenen pending işlem kullanıcı devamını bekler', () => {
    const suspended = suspendPending(queued().s)
    expect(finish(suspended)).toBe(suspended)
    expect(finish(resumeTransaction(suspended, suspended.transactionIds[0]!)).blockIds).toHaveLength(1)
  })
})
