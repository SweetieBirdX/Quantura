import type { ActorId, Catalog } from './catalog-schema'
import type { AuditEvent, Snapshot, Transaction } from './schemas'
import { evaluatePermission } from './permissions'
import { targetId } from './engine'
import { eventLabels } from './labels'

export function canReadAudit(state: Snapshot, catalog: Catalog, actorId: ActorId) {
  return evaluatePermission(state, catalog, actorId, 'audit').ok
}
export function visibleEvents(state: Snapshot, catalog: Catalog, actorId: ActorId) {
  const all = canReadAudit(state, catalog, actorId)
  return state.eventIds.map(id => state.auditEvents[id]!).filter(event => all || event.actorId === actorId)
}
export function visibleTransactions(state: Snapshot, catalog: Catalog, actorId: ActorId) {
  const all = canReadAudit(state, catalog, actorId)
  return state.transactionIds.map(id => state.transactions[id]!).filter(tx => all || tx.actorContext.actorId === actorId)
}
// Explicit one-way relationships prevent a selected old revision from matching a newer production baseline.
export function eventTargets(state: Snapshot, event: AuditEvent): string[] {
  const refs = state.entities
  const targets = new Set([event.targetId])
  const tx = event.transactionId ? state.transactions[event.transactionId] : undefined
  if (tx) {
    targets.add(targetId(tx.command))
    if (tx.signatureBundleId) targets.add(refs.signatures[tx.signatureBundleId]!.versionId)
    if (tx.command.kind === 'CREATE_REVISION') {
      targets.add(tx.command.previousVersionId)
      const previousId = tx.command.previousVersionId
      const version = Object.values(refs.versions).find(item => item.previousVersionId === previousId)
      if (version) targets.add(version.id)
    }
  }
  const quality = refs.qualityReports[event.targetId]
  const payment = refs.paymentRequests[event.targetId]
  if (quality) { targets.add(quality.lotId); targets.add(quality.documentVersionId) }
  if (payment) { targets.add(payment.lotId); targets.add(payment.contractId); targets.add(payment.acceptedDeliveryId) }
  for (const delivery of Object.values(refs.deliveries)) if (targets.has(delivery.id) || targets.has(delivery.documentVersionId)) {
    targets.add(delivery.lotId); targets.add(delivery.id); targets.add(delivery.documentVersionId)
  }
  for (const report of Object.values(refs.qualityReports)) if (targets.has(report.documentVersionId)) targets.add(report.lotId)
  for (const lot of Object.values(refs.lots)) if (targets.has(lot.id) || targets.has(lot.workOrderId) || targets.has(lot.specificationVersionId)) {
    targets.add(lot.id); targets.add(lot.workOrderId); targets.add(lot.specificationVersionId)
  }
  for (const version of Object.values(refs.versions)) if (targets.has(version.id)) targets.add(version.documentId)
  for (const contract of Object.values(refs.contracts)) if (targets.has(contract.workOrderId) || targets.has('doc-contract')) targets.add(contract.id)
  return [...targets]
}
export type AuditFilters = { target?: string; outcome?: string; ledger?: string; organization?: string; query?: string }
export function filterEvents(state: Snapshot, catalog: Catalog, actorId: ActorId, filters: AuditFilters) {
  const query = filters.query?.trim().toLocaleLowerCase('tr-TR')
  return visibleEvents(state, catalog, actorId).filter(event => {
    const actor = catalog.actors.find(item => item.id === event.actorId)!
    const targets = eventTargets(state, event)
    return (!filters.target || targets.includes(filters.target)) && (!filters.outcome || event.outcome === filters.outcome) &&
      (!filters.ledger || event.ledgerStatus === filters.ledger) && (!filters.organization || actor.organizationId === filters.organization) &&
      (!query || [event.id, event.kind, eventLabels[event.kind], event.transactionId, event.blockId, event.batchId, actor.name, ...targets].some(value => value?.toLocaleLowerCase('tr-TR').includes(query)))
  }).reverse()
}
export function eventReason(state: Snapshot, event: AuditEvent) {
  const tx = event.transactionId && state.transactions[event.transactionId]
  return tx && 'reason' in tx.command ? tx.command.reason : null
}
export function transactionEvents(state: Snapshot, tx: Transaction) {
  return state.eventIds.map(id => state.auditEvents[id]!).filter(event => event.transactionId === tx.id)
}
