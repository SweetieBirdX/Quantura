import type { Command, Snapshot, ActorContext, Transaction } from './schemas'
import type { DomainErrorCode } from './errors'
import { evidenceTemplate, evidenceVersionId, evidenceDocumentId } from './evidence'
import { nextId } from './records'
import { scenarioTime } from './permissions'

export type SupplyCommand = Extract<Command, { kind: 'COMPLETE_PRODUCTION' | 'ATTACH_QUALITY_REPORT' | 'SHIP_DELIVERY' | 'RECEIVE_DELIVERY' | 'ACCEPT_DELIVERY' | 'REJECT_DELIVERY' | 'PREPARE_CORRECTED_DELIVERY' }>
export function isSupplyCommand(command: Command): command is SupplyCommand {
  return ['COMPLETE_PRODUCTION', 'ATTACH_QUALITY_REPORT', 'SHIP_DELIVERY', 'RECEIVE_DELIVERY', 'ACCEPT_DELIVERY', 'REJECT_DELIVERY', 'PREPARE_CORRECTED_DELIVERY'].includes(command.kind)
}
export function supplyTarget(command: SupplyCommand) {
  if ('workOrderId' in command) return command.workOrderId
  if ('lotId' in command) return command.lotId
  return 'deliveryId' in command ? command.deliveryId : command.rejectedDeliveryId
}
export function supplyContext(state: Snapshot, command: SupplyCommand) {
  const deliveryId = 'rejectedDeliveryId' in command ? command.rejectedDeliveryId : 'deliveryId' in command ? command.deliveryId : null
  const delivery = deliveryId ? state.entities.deliveries[deliveryId] : undefined
  const lot = 'lotId' in command ? state.entities.lots[command.lotId] : delivery ? state.entities.lots[delivery.lotId] : undefined
  const work = 'workOrderId' in command ? state.entities.workOrders[command.workOrderId] : lot ? state.entities.workOrders[lot.workOrderId] : undefined
  const contract = work && Object.values(state.entities.contracts).find(item => item.workOrderId === work.id)
  return { delivery, lot, work, contract }
}
export function supplyResources(state: Snapshot, command: SupplyCommand): Record<string, number> {
  const { delivery, lot, work, contract } = supplyContext(state, command)
  const keys: Record<string, number> = {}
  if (work) keys['work/' + work.id] = work.revision
  if (lot) keys['lot/' + lot.id] = lot.revision
  if (delivery) keys['delivery/' + delivery.id] = delivery.revision
  if (contract && command.kind === 'ACCEPT_DELIVERY') keys['contract/' + contract.id] = contract.revision
  if (work && command.kind === 'COMPLETE_PRODUCTION') keys['document/' + work.specificationDocumentId] = state.entities.documents[work.specificationDocumentId]!.revision
  return keys
}
export function supplySignatureVersion(state: Snapshot, command: SupplyCommand) {
  if (command.kind === 'ATTACH_QUALITY_REPORT') return evidenceVersionId(command.lotId + '-' + command.templateId)
  if (command.kind === 'SHIP_DELIVERY') return command.deliveryId ? state.entities.deliveries[command.deliveryId]!.documentVersionId : evidenceVersionId('delivery-' + command.lotId + '-1')
  return supplyContext(state, command).delivery?.documentVersionId
}
export function supplyEvidenceError(state: Snapshot, lotId: string, templateId: string, kind: 'quality' | 'delivery'): DomainErrorCode | null {
  const lot = state.entities.lots[lotId]
  const work = lot && state.entities.workOrders[lot.workOrderId]
  const template = evidenceTemplate(templateId)
  if (!lot || !work || !template || template.kind !== kind) return 'TARGET_UNKNOWN'
  if (template.projectId !== work.projectId || template.lotId !== lot.id || template.recipientOrgId !== 'org-prime' || template.versionBinding !== 'approved' || lot.specificationVersionId !== work.approvedVersionId) return 'EVIDENCE_MISMATCH'
  if (template.quantity !== lot.producedQuantity) return 'QUANTITY_MISMATCH'
  return template.integrity === 'valid' ? null : 'INTEGRITY_INVALID'
}
export function checkSupply(state: Snapshot, command: SupplyCommand, context: ActorContext): DomainErrorCode | null {
  const { lot, work, delivery, contract } = supplyContext(state, command)
  if (!work) return 'TARGET_UNKNOWN'
  if (work.projectId !== context.projectId) return 'PROJECT_MISMATCH'
  if ('signatureFixture' in command && command.signatureFixture !== 'valid') return 'SIGNATURE_INVALID'
  if (command.kind === 'COMPLETE_PRODUCTION') {
    const doc = state.entities.documents[work.specificationDocumentId]
    if (work.status !== 'ready' || !work.approvedVersionId || work.approvedVersionId !== doc?.effectiveVersionId || state.entities.versions[work.approvedVersionId]?.reviewStatus !== 'approved' || work.lotId) return 'PRODUCTION_NOT_READY'
    return command.quantity === work.quantity ? null : 'QUANTITY_MISMATCH'
  }
  if (!lot || work.lotId !== lot.id || lot.specificationVersionId !== work.approvedVersionId || state.entities.versions[lot.specificationVersionId]?.reviewStatus !== 'approved') return 'EVIDENCE_MISMATCH'
  if (work.status !== 'produced') return 'STATE_CONFLICT'
  const quality = lot.qualityReportId ? state.entities.qualityReports[lot.qualityReportId] : undefined
  const latestDelivery = lot.deliveryIds.at(-1)
  if (command.kind === 'ATTACH_QUALITY_REPORT') {
    if (lot.deliveryIds.length || quality?.result === 'passed' || Object.values(state.entities.qualityReports).some(item => item.lotId === lot.id && state.entities.versions[item.documentVersionId]?.templateId === command.templateId)) return 'STATE_CONFLICT'
    return supplyEvidenceError(state, lot.id, command.templateId, 'quality')
  }
  if (!quality || quality.result !== 'passed') return 'QUALITY_REQUIRED'
  if (command.kind === 'SHIP_DELIVERY') {
    if (command.quantity !== work.quantity || command.quantity !== lot.producedQuantity) return 'QUANTITY_MISMATCH'
    const error = supplyEvidenceError(state, lot.id, command.deliveryTemplateId, 'delivery')
    if (error) return error
    if (command.deliveryId === null) return lot.deliveryIds.length === 0 ? null : 'STATE_CONFLICT'
    return delivery?.lotId === lot.id && delivery.id === latestDelivery && delivery.status === 'prepared' && state.entities.versions[delivery.documentVersionId]?.templateId === command.deliveryTemplateId ? null : 'STATE_CONFLICT'
  }
  if (!delivery || delivery.id !== latestDelivery) return 'STATE_CONFLICT'
  if (command.kind === 'PREPARE_CORRECTED_DELIVERY') {
    if (delivery.status !== 'rejected') return 'STATE_CONFLICT'
    return command.correctedTemplateId === 'delivery-corrected' ? supplyEvidenceError(state, lot.id, command.correctedTemplateId, 'delivery') : 'EVIDENCE_MISMATCH'
  }
  if (command.kind === 'RECEIVE_DELIVERY') return delivery.status === 'shipped' && delivery.recipientOrgId === context.organizationId ? null : 'STATE_CONFLICT'
  if (delivery.status !== 'received' || !delivery.receiptId || state.entities.deliveryReceipts[delivery.receiptId]?.deliveryId !== delivery.id) return 'RECEIPT_REQUIRED'
  if (!contract || contract.projectId !== work.projectId || contract.requiredRecipientOrgId !== context.organizationId || delivery.recipientOrgId !== context.organizationId || delivery.deliveredQuantity !== contract.requiredQuantity || delivery.deliveredQuantity !== lot.producedQuantity) return 'EVIDENCE_MISMATCH'
  const evidence = state.entities.versions[delivery.documentVersionId]
  if (!evidence) return 'TARGET_UNKNOWN'
  return supplyEvidenceError(state, lot.id, evidence.templateId, 'delivery')
}
function addEvidence(state: Snapshot, versionId: string, templateId: string) {
  const docId = evidenceDocumentId(versionId)
  state.entities.documents[docId] = { id: docId, projectId: 'project-k17', ownerOrgId: 'org-subcontractor', candidateVersionId: versionId, effectiveVersionId: versionId, versionIds: [versionId], revision: 0 }
  state.entities.versions[versionId] = { id: versionId, documentId: docId, versionLabel: '1.0', templateId, previousVersionId: null, expectedDigestRef: 'digest-' + versionId, reviewStatus: 'approved', revision: 0 }
}
export function commitSupply(state: Snapshot, tx: Transaction, command: SupplyCommand): { kind: string; target: string }[] {
  const { lot, work, delivery, contract } = supplyContext(state, command)
  const actorId = tx.actorContext.actorId
  const event = (kind: string, target = supplyTarget(command)) => [{ kind, target }]
  if (command.kind === 'COMPLETE_PRODUCTION') {
    const id = 'lot-017'
    state.entities.lots[id] = { id, displayCode: 'PARTİ-017', workOrderId: work!.id, specificationVersionId: work!.approvedVersionId!, producedQuantity: command.quantity, qualityReportId: null, deliveryIds: [], transactionId: tx.id, revision: 0 }
    work!.status = 'produced'; work!.lotId = id; work!.revision++
    return event('production_completed', id)
  }
  if (command.kind === 'ATTACH_QUALITY_REPORT') {
    const id = nextId(state, 'quality')
    const documentVersionId = supplySignatureVersion(state, command)!
    addEvidence(state, documentVersionId, command.templateId)
    state.entities.qualityReports[id] = { id, lotId: lot!.id, documentVersionId, result: evidenceTemplate(command.templateId)!.result, verifiedBy: actorId, signatureBundleId: tx.signatureBundleId!, transactionId: tx.id, revision: 0 }
    lot!.qualityReportId = id; lot!.revision++
    return event('quality_attached', id)
  }
  if (command.kind === 'SHIP_DELIVERY' || command.kind === 'PREPARE_CORRECTED_DELIVERY') {
    const correction = command.kind === 'PREPARE_CORRECTED_DELIVERY'
    if (!correction && delivery) { delivery.status = 'shipped'; delivery.shipmentTransactionId = tx.id; delivery.revision++; lot!.revision++; return event('delivery_shipped', delivery.id) }
    const id = 'delivery-' + lot!.id + '-' + (lot!.deliveryIds.length + 1)
    const documentVersionId = evidenceVersionId(id)
    addEvidence(state, documentVersionId, correction ? command.correctedTemplateId : command.deliveryTemplateId)
    state.entities.deliveries[id] = { id, lotId: lot!.id, documentVersionId, deliveredQuantity: lot!.producedQuantity, recipientOrgId: 'org-prime', status: correction ? 'prepared' : 'shipped', previousDeliveryId: correction ? delivery!.id : null, receiptId: null, decisionId: null, preparationTransactionId: correction ? tx.id : null, shipmentTransactionId: correction ? null : tx.id, revision: 0 }
    lot!.deliveryIds.push(id); lot!.revision++
    return event(correction ? 'delivery_corrected' : 'delivery_shipped', id)
  }
  if (command.kind === 'RECEIVE_DELIVERY') {
    const id = nextId(state, 'receipt')
    state.entities.deliveryReceipts[id] = { id, deliveryId: delivery!.id, actorId, receivedAt: scenarioTime(state), transactionId: tx.id }
    delivery!.status = 'received'; delivery!.receiptId = id; delivery!.revision++
    return event('delivery_received')
  }
  const accepted = command.kind === 'ACCEPT_DELIVERY'
  const id = nextId(state, 'decision')
  state.entities.deliveryDecisions[id] = { id, deliveryId: delivery!.id, actorId, decision: accepted ? 'accepted' : 'rejected', reason: command.kind === 'REJECT_DELIVERY' ? command.reason : null, signatureBundleId: tx.signatureBundleId!, transactionId: tx.id }
  delivery!.status = accepted ? 'accepted' : 'rejected'; delivery!.decisionId = id; delivery!.revision++
  const events = event(accepted ? 'delivery_accepted' : 'delivery_rejected')
  if (accepted) {
    work!.status = 'completed'; work!.revision++
    if (contract && !contract.paymentRequestId) {
      const paymentId = nextId(state, 'payment')
      state.entities.paymentRequests[paymentId] = { id: paymentId, contractId: contract.id, lotId: lot!.id, acceptedDeliveryId: delivery!.id, acceptanceDecisionId: id, status: 'triggered', transactionId: tx.id }
      contract.paymentRequestId = paymentId; contract.revision++
      events.push({ kind: 'payment_requested', target: paymentId })
    }
  }
  return events
}
