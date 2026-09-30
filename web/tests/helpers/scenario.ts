import { catalog } from '@/data/catalog'
import { createInitialState } from '@/data/create-initial-state'
import { advanceTransaction, submitCommand } from '@/domain/engine'
import type { Snapshot, Command } from '@/domain/schemas'
import type { ActorId } from '@/domain/catalog-schema'

export const seed = () => createInitialState('run-supply', '2026-09-29T10:00:00.000Z')
export function apply(state: Snapshot, command: Command, actor: ActorId = 'actor-engineer') { return submitCommand(state, catalog, actor, command) }
export function finish(state: Snapshot, txId = state.transactionIds.at(-1)!) {
  for (let i = 0; i < 6; i++) state = advanceTransaction(state, catalog, state.session.runId, txId, state.transactions[txId]!.phase)
  return state
}
export function run(state: Snapshot, command: Command, actor: ActorId = 'actor-engineer') {
  const result = apply(state, command, actor)
  if (result.result.kind === 'denied') throw new Error(result.result.code)
  return result.result.kind === 'queued' ? finish(result.snapshot, result.result.transactionId) : result.snapshot
}
export function approved(revised = false) {
  let state = seed()
  const send = (versionId: string) => {
    state = run(state, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' })
    state = run(state, { kind: 'VERIFY_INTEGRITY', versionId, contentVariant: 'original' })
    state = run(state, { kind: 'SUBMIT_SPECIFICATION', versionId, verificationId: Object.values(state.entities.verifications).at(-1)!.id, contentVariant: 'original', signatureFixture: 'valid' })
  }
  send('version-spec-1-0')
  if (revised) {
    state = run(state, { kind: 'VERIFY_ACCESS', versionId: 'version-spec-1-0', purpose: 'read_document' }, 'actor-reviewer')
    state = run(state, { kind: 'REQUEST_REVISION', versionId: 'version-spec-1-0', reason: 'Ölçüm noktası düzeltilmeli.' }, 'actor-reviewer')
    state = run(state, { kind: 'CREATE_REVISION', documentId: 'doc-specification', previousVersionId: 'version-spec-1-0' })
    send(state.entities.documents['doc-specification']!.candidateVersionId)
  }
  const versionId = state.entities.documents['doc-specification']!.candidateVersionId
  for (const [actor, approvalStage] of [['actor-reviewer', 'prime'], ['actor-authority', 'authority']] as const) {
    state = run(state, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' }, actor)
    state = run(state, { kind: 'APPROVE_SPECIFICATION', versionId, approvalStage, signatureFixture: 'valid' }, actor)
  }
  return state
}
export const production = { kind: 'COMPLETE_PRODUCTION', workOrderId: 'work-order-017', quantity: 10 } satisfies Command
export const quality = { kind: 'ATTACH_QUALITY_REPORT', lotId: 'lot-017', templateId: 'quality-passed', signatureFixture: 'valid' } satisfies Command
export const ship = { kind: 'SHIP_DELIVERY', lotId: 'lot-017', deliveryId: null, deliveryTemplateId: 'delivery-original', quantity: 10, signatureFixture: 'valid' } satisfies Command
export const firstDelivery = 'delivery-lot-017-1'
export const receive = { kind: 'RECEIVE_DELIVERY', deliveryId: firstDelivery } satisfies Command
export const accept = { kind: 'ACCEPT_DELIVERY', deliveryId: firstDelivery, signatureFixture: 'valid' } satisfies Command
export function produced() { return run(approved(), production) }
export function qualityPassed() { return run(produced(), quality) }
export function shipped() { return run(qualityPassed(), ship) }
export function received() { return run(shipped(), receive, 'actor-reviewer') }
