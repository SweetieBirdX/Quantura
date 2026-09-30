import { describe, expect, it } from 'vitest'
import { catalog } from '@/data/catalog'
import type { ActorId } from '@/domain/catalog-schema'
import type { Snapshot } from '@/domain/schemas'
import { resumeTransaction } from '@/domain/engine'
import { credentialActivity, eligibleActors, revisionContext } from '@/domain/recovery-selectors'
import { pendingForVersion, selectDocumentAccess, selectPendingWork, selectVerification } from '@/domain/document-selectors'
import { validateSnapshot } from '@/domain/validate-snapshot'
import { recordRoute } from '@/app/record-routes'
import { eventReason, filterEvents } from '@/domain/audit-selectors'
import { verifyAuditProof } from '@/domain/audit-proof'
import { seed, apply, run, finish, production, quality, ship, receive, accept } from '../helpers/scenario'

const originalId = 'version-spec-1-0'
const access = (state: Snapshot, versionId: string, actor: ActorId) => run(state, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' }, actor)
function send(state: Snapshot, versionId = originalId, actor: ActorId = 'actor-engineer') {
  state = access(state, versionId, actor)
  state = run(state, { kind: 'VERIFY_INTEGRITY', versionId, contentVariant: 'original' }, actor)
  return apply(state, { kind: 'SUBMIT_SPECIFICATION', versionId, verificationId: Object.values(state.entities.verifications).at(-1)!.id, contentVariant: 'original', signatureFixture: 'valid' }, actor).snapshot
}
function review(stage: 'prime' | 'authority') {
  let state = access(finish(send(seed())), originalId, 'actor-reviewer')
  if (stage === 'authority') {
    state = run(state, { kind: 'APPROVE_SPECIFICATION', versionId: originalId, approvalStage: 'prime', signatureFixture: 'valid' }, 'actor-reviewer')
    state = access(state, originalId, 'actor-authority')
  }
  return state
}

describe('P6 kurum kararları ve revizyon dönüşü', () => {
  it.each([
    ['prime', 'REQUEST_REVISION'], ['prime', 'REJECT_SPECIFICATION'],
    ['authority', 'REQUEST_REVISION'], ['authority', 'REJECT_SPECIFICATION'],
  ] as const)('%s kurumunun %s kararı geçmişi korur; yeni sürüm yeniden onaylanıp sözleşmeyi tamamlar', (stage, kind) => {
    let state = review(stage)
    const previousApprovals = structuredClone(state.entities.approvals)
    const reason = '  Ölçüm noktaları güncellenmeli.  '
    state = run(state, { kind, versionId: originalId, reason }, stage === 'prime' ? 'actor-reviewer' : 'actor-authority')
    const decision = revisionContext(state, originalId)!.decision!
    expect(decision.reason).toBe(reason.trim())
    expect(revisionContext(state, originalId)?.canCreate).toBe(true)
    expect(selectPendingWork(state, catalog, 'actor-engineer')?.action.kind).toBe('revise')
    expect(selectPendingWork(state, catalog, 'actor-reviewer')).toBeNull()
    const command = { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: originalId } as const
    const pending = apply(state, command).snapshot
    expect(pendingForVersion(pending, originalId)?.command.kind).toBe('CREATE_REVISION')
    expect(revisionContext(pending, originalId)?.canCreate).toBe(false)
    expect(pending.entities.documents['doc-specification']!.versionIds).toEqual([originalId])
    expect(apply(pending, command).snapshot).toBe(pending)
    state = finish(pending)
    const newId = state.entities.documents['doc-specification']!.candidateVersionId
    expect(revisionContext(state, originalId)?.canCreate).toBe(false)
    expect(state.entities.versions[newId]).toMatchObject({ versionLabel: '1.1', previousVersionId: originalId, reviewStatus: 'draft' })
    expect(state.entities.approvals).toMatchObject(previousApprovals)
    expect(Object.values(state.entities.approvals).some(item => item.versionId === newId)).toBe(false)
    expect(selectDocumentAccess(state, catalog, 'actor-engineer', newId).granted).toBe(false)
    expect(selectVerification(state, 'actor-engineer', newId, 'original')).toBeUndefined()
    expect(state.entities.workOrders['work-order-017']!.status).toBe('awaiting_approval')
    expect(state.entities.documents['doc-specification']!.effectiveVersionId).toBeNull()
    state = finish(send(state, newId))
    for (const [actor, approvalStage] of [['actor-reviewer', 'prime'], ['actor-authority', 'authority']] as const) {
      state = access(state, newId, actor)
      state = run(state, { kind: 'APPROVE_SPECIFICATION', versionId: newId, approvalStage, signatureFixture: 'valid' }, actor)
    }
    for (const command of [production, quality, ship, receive, accept]) {
      state = run(state, command, command.kind === 'RECEIVE_DELIVERY' || command.kind === 'ACCEPT_DELIVERY' ? 'actor-reviewer' : 'actor-engineer')
    }
    expect(state.entities.lots['lot-017']!.specificationVersionId).toBe(newId)
    expect(Object.values(state.entities.paymentRequests)).toHaveLength(1)
    expect(Object.values(state.entities.paymentRequests)[0]!.status).toBe('triggered')
    const event = Object.values(state.auditEvents).find(item => item.transactionId === decision.transactionId)!
    expect(eventReason(state, event)).toBe(reason.trim())
    expect(verifyAuditProof(state, event.id)).toBe('valid')
    expect(validateSnapshot(state, catalog).ok).toBe(true)
  })
  it('tekrar reddedilen v1.1 yeni v1.2 oluşturur; eski adaydan yeni revizyon üretilemez', () => {
    let state = run(review('prime'), { kind: 'REJECT_SPECIFICATION', versionId: originalId, reason: 'Ölçüt eksik.' }, 'actor-reviewer')
    state = run(state, { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: originalId })
    const v11 = state.entities.documents['doc-specification']!.candidateVersionId
    state = access(finish(send(state, v11)), v11, 'actor-reviewer')
    state = run(state, { kind: 'REQUEST_REVISION', versionId: v11, reason: 'Ek ölçüm gerekli.' }, 'actor-reviewer')
    expect(apply(state, { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: originalId }, 'actor-engineer-backup').result).toMatchObject({ code: 'STALE_VERSION' })
    state = run(state, { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: v11 })
    const document = state.entities.documents['doc-specification']!
    expect(document.versionIds.map(id => state.entities.versions[id]!.versionLabel)).toEqual(['1.0', '1.1', '1.2'])
    expect(validateSnapshot(state, catalog).ok).toBe(true)
  })
  it.each(['REQUEST_REVISION', 'REJECT_SPECIFICATION', 'REVOKE_CREDENTIAL'] as const)('%s boş veya uzun gerekçeyi kaydetmez', kind => {
    const state = review('prime')
    for (const reason of ['  ', 'ab', 'x'.repeat(401)]) {
      const command = kind === 'REVOKE_CREDENTIAL' ? { kind, credentialId: 'credential-actor-engineer', reason } : { kind, versionId: originalId, reason }
      const result = apply(state, command, kind === 'REVOKE_CREDENTIAL' ? 'actor-authority' : 'actor-reviewer')
      expect(result.result).toMatchObject({ code: 'INVALID_COMMAND' })
      expect(result.snapshot).toBe(state)
    }
  })
})

describe('P6 yetki iptali ve yedek profille devam', () => {
  it('T17 bekleyen belge iptal sonrası reddedilir; Can kendi erişimi ve imzasıyla devam eder', () => {
    let state = send(seed())
    const txId = state.transactionIds.at(-1)!
    state.networkAvailability['org-subcontractor'] = false
    state = finish(state)
    const oldSignatures = structuredClone(state.entities.signatures)
    const revoke = { kind: 'REVOKE_CREDENTIAL', credentialId: 'credential-actor-engineer', reason: 'Görev devri.' } as const
    state = apply(state, revoke, 'actor-authority').snapshot
    expect(credentialActivity(state, revoke.credentialId).affected.map(item => item.id)).toEqual([txId])
    expect(credentialActivity(state, revoke.credentialId).pending).toBeDefined()
    expect(state.entities.credentials[revoke.credentialId]!.revokedAt).toBeNull()
    expect(apply(state, revoke, 'actor-authority').snapshot).toBe(state)
    state = finish(state)
    expect(credentialActivity(state, revoke.credentialId).committed).toBeDefined()
    expect(selectDocumentAccess(state, catalog, 'actor-engineer', originalId).granted).toBe(false)
    expect(eligibleActors(state, catalog, 'submit_specification').map(actor => actor.id)).toEqual(['actor-engineer-backup'])
    expect(apply(state, { kind: 'VERIFY_ACCESS', versionId: originalId, purpose: 'read_document' }).result).toMatchObject({ code: 'CREDENTIAL_REVOKED' })
    state.networkAvailability['org-subcontractor'] = true
    state = finish(resumeTransaction(state, txId), txId)
    expect(state.transactions[txId]).toMatchObject({ phase: 'rejected', failureCode: 'CREDENTIAL_REVOKED', blockId: null })
    expect(state.entities.signatures).toMatchObject(oldSignatures)
    expect(state.entities.versions[originalId]!.reviewStatus).toBe('draft')
    state = finish(send(state, originalId, 'actor-engineer-backup'))
    expect(state.entities.versions[originalId]!.reviewStatus).toBe('awaiting_prime')
    expect(state.transactions[state.transactionIds.at(-1)!]!.actorContext.actorId).toBe('actor-engineer-backup')
    expect(state.transactions[txId]!.actorContext.actorId).toBe('actor-engineer')
    expect(recordRoute(state, revoke.credentialId).href).toContain('credential=credential-actor-engineer')
    expect(filterEvents(state, catalog, 'actor-authority', { target: revoke.credentialId }).some(event => event.kind === 'credential_revoked')).toBe(true)
    expect(validateSnapshot(state, catalog).ok).toBe(true)
  })
  it.each(['actor-engineer', 'actor-engineer-backup', 'actor-reviewer', 'actor-auditor', 'actor-outsider'] as const)('%s başka kullanıcının yetkisini iptal edemez', actor => {
    const state = seed()
    const result = apply(state, { kind: 'REVOKE_CREDENTIAL', credentialId: 'credential-actor-engineer', reason: 'Görev devri.' }, actor)
    expect(result.result.kind).toBe('denied')
    expect(result.snapshot.entities.credentials).toEqual(state.entities.credentials)
    expect(result.snapshot.transactionIds).toEqual([])
  })
})
