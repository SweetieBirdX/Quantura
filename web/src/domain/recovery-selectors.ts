import type { ActorId, Catalog } from './catalog-schema'
import type { Permission, Snapshot } from './schemas'
import { evaluatePermission } from './permissions'
import { isPending } from './engine'

export function eligibleActors(state: Snapshot, catalog: Catalog, permission: Permission, except?: ActorId) {
  return catalog.actors.filter(actor => actor.id !== except && evaluatePermission(state, catalog, actor.id, permission).ok)
}

export function revisionContext(state: Snapshot, versionId: string) {
  const version = state.entities.versions[versionId]
  const document = version && state.entities.documents[version.documentId]
  if (!version || !document || document.id !== 'doc-specification') return null
  const decision = Object.values(state.entities.approvals).find(item => item.versionId === versionId && item.decision !== 'approved')
  const pending = Object.values(state.transactions).find(tx => isPending(tx) && tx.resourceKeys.includes('document/' + document.id))
  const canCreate = document.candidateVersionId === versionId && ['revision_requested', 'rejected'].includes(version.reviewStatus) &&
    state.entities.workOrders['work-order-017']?.status === 'awaiting_approval' && !pending
  return { document, version, decision, pending, canCreate, nextLabel: '1.' + document.versionIds.length }
}

export function credentialActivity(state: Snapshot, credentialId: string) {
  const entries = state.transactionIds.map(id => state.transactions[id]!).filter(tx =>
    tx.command.kind === 'REVOKE_CREDENTIAL' && tx.command.credentialId === credentialId)
  return {
    pending: entries.find(isPending),
    committed: entries.find(tx => tx.phase === 'committed'),
    affected: Object.values(state.transactions).filter(tx => isPending(tx) && tx.actorContext.credentialId === credentialId),
  }
}
