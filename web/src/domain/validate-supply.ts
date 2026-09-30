import type { Snapshot } from './schemas'
import { evidenceTemplate, evidenceDocumentId } from './evidence'
import { supplyEvidenceError } from './supply'

export function validateSupply(s: Snapshot, ensure: (value: unknown) => void) {
  const r = s.entities
  const committed = (id: string, kind: string) => s.transactions[id]?.phase === 'committed' && s.transactions[id]?.command.kind === kind
  for (const work of Object.values(r.workOrders)) {
    ensure((work.status === 'produced' || work.status === 'completed') === !!work.lotId)
    if (work.lotId) ensure(r.lots[work.lotId]?.specificationVersionId === work.approvedVersionId)
  }
  for (const lot of Object.values(r.lots)) {
    const work = r.workOrders[lot.workOrderId]!
    ensure(lot.producedQuantity === work.quantity && committed(lot.transactionId, 'COMPLETE_PRODUCTION'))
    const command = s.transactions[lot.transactionId]!.command
    ensure(command.kind === 'COMPLETE_PRODUCTION' && command.workOrderId === work.id && command.quantity === lot.producedQuantity)
    ensure(new Set(lot.deliveryIds).size === lot.deliveryIds.length)
    ensure(Object.values(r.deliveries).filter(d => d.lotId === lot.id).length === lot.deliveryIds.length)
    const accepted = lot.deliveryIds.map(id => r.deliveries[id]!).filter(d => d.status === 'accepted')
    ensure(accepted.length <= 1 && (work.status === 'completed') === (accepted.length === 1))
    if (lot.deliveryIds.length) ensure(lot.qualityReportId && r.qualityReports[lot.qualityReportId]?.result === 'passed')
  }
  for (const quality of Object.values(r.qualityReports)) {
    const version = r.versions[quality.documentVersionId]!
    const template = evidenceTemplate(version.templateId)
    const tx = s.transactions[quality.transactionId]!
    ensure(committed(tx.id, 'ATTACH_QUALITY_REPORT') && tx.actorContext.actorId === quality.verifiedBy && tx.actorContext.organizationId === 'org-subcontractor')
    ensure(tx.command.kind === 'ATTACH_QUALITY_REPORT' && tx.command.lotId === quality.lotId && tx.command.templateId === version.templateId)
    ensure(template?.kind === 'quality' && template.result === quality.result && !supplyEvidenceError(s, quality.lotId, version.templateId, 'quality'))
    ensure(tx.signatureBundleId === quality.signatureBundleId && r.signatures[quality.signatureBundleId]?.versionId === version.id)
  }
  for (const delivery of Object.values(r.deliveries)) {
    const lot = r.lots[delivery.lotId]!
    const version = r.versions[delivery.documentVersionId]!
    const index = lot.deliveryIds.indexOf(delivery.id)
    ensure(index >= 0 && delivery.previousDeliveryId === (lot.deliveryIds[index - 1] ?? null))
    ensure(delivery.deliveredQuantity === lot.producedQuantity && delivery.recipientOrgId === 'org-prime')
    ensure(!supplyEvidenceError(s, lot.id, version.templateId, 'delivery'))
    if (delivery.previousDeliveryId) {
      ensure(delivery.preparationTransactionId && committed(delivery.preparationTransactionId, 'PREPARE_CORRECTED_DELIVERY'))
      const command = s.transactions[delivery.preparationTransactionId!]!.command
      ensure(command.kind === 'PREPARE_CORRECTED_DELIVERY' && command.rejectedDeliveryId === delivery.previousDeliveryId && command.correctedTemplateId === version.templateId)
    } else ensure(delivery.preparationTransactionId === null)
    if (delivery.status === 'prepared') ensure(delivery.previousDeliveryId && !delivery.shipmentTransactionId && !delivery.receiptId && !delivery.decisionId)
    else {
      ensure(delivery.shipmentTransactionId && committed(delivery.shipmentTransactionId, 'SHIP_DELIVERY'))
      const tx = s.transactions[delivery.shipmentTransactionId!]!
      ensure(tx.command.kind === 'SHIP_DELIVERY' && tx.command.lotId === lot.id && tx.command.deliveryId === (delivery.previousDeliveryId ? delivery.id : null) && tx.command.quantity === delivery.deliveredQuantity && tx.command.deliveryTemplateId === version.templateId)
    }
    ensure((['received', 'accepted', 'rejected'].includes(delivery.status)) === !!delivery.receiptId)
    ensure((['accepted', 'rejected'].includes(delivery.status)) === !!delivery.decisionId)
    if (delivery.receiptId) ensure(r.deliveryReceipts[delivery.receiptId]?.deliveryId === delivery.id)
    if (delivery.decisionId) ensure(r.deliveryDecisions[delivery.decisionId]?.deliveryId === delivery.id && r.deliveryDecisions[delivery.decisionId]?.decision === delivery.status)
  }
  for (const receipt of Object.values(r.deliveryReceipts)) {
    const tx = s.transactions[receipt.transactionId]
    ensure(r.deliveries[receipt.deliveryId]?.receiptId === receipt.id && committed(receipt.transactionId, 'RECEIVE_DELIVERY'))
    ensure(tx?.command.kind === 'RECEIVE_DELIVERY' && tx.command.deliveryId === receipt.deliveryId && tx.actorContext.actorId === receipt.actorId && tx.actorContext.organizationId === 'org-prime')
  }
  for (const decision of Object.values(r.deliveryDecisions)) {
    const tx = s.transactions[decision.transactionId]
    ensure(r.deliveries[decision.deliveryId]?.decisionId === decision.id && committed(decision.transactionId, decision.decision === 'accepted' ? 'ACCEPT_DELIVERY' : 'REJECT_DELIVERY'))
    ensure(tx && 'deliveryId' in tx.command && tx.command.deliveryId === decision.deliveryId && tx.actorContext.actorId === decision.actorId && tx.actorContext.organizationId === 'org-prime' && tx.signatureBundleId === decision.signatureBundleId)
    ensure(decision.decision === 'accepted' ? decision.reason === null : !!decision.reason?.trim())
  }
  for (const contract of Object.values(r.contracts)) {
    const work = r.workOrders[contract.workOrderId]!
    ensure((work.status === 'completed') === !!contract.paymentRequestId)
    ensure(contract.projectId === work.projectId)
  }
  for (const payment of Object.values(r.paymentRequests)) {
    const contract = r.contracts[payment.contractId]!
    const delivery = r.deliveries[payment.acceptedDeliveryId]!
    const decision = r.deliveryDecisions[payment.acceptanceDecisionId]
    const lot = r.lots[payment.lotId]!
    ensure(contract.workOrderId === lot.workOrderId && delivery.lotId === lot.id && delivery.decisionId === payment.acceptanceDecisionId)
    ensure(delivery.deliveredQuantity === contract.requiredQuantity && delivery.recipientOrgId === contract.requiredRecipientOrgId)
    ensure(lot.qualityReportId && r.qualityReports[lot.qualityReportId]?.result === contract.requiredQuality)
    ensure(decision?.decision === 'accepted' && decision.transactionId === payment.transactionId)
    ensure(s.eventIds.filter(id => s.auditEvents[id]?.kind === 'payment_requested' && s.auditEvents[id]?.targetId === payment.id && s.auditEvents[id]?.transactionId === payment.transactionId).length === 1)
  }
  for (const version of Object.values(r.versions)) {
    if (!evidenceTemplate(version.templateId)) continue
    ensure(version.documentId === evidenceDocumentId(version.id) && version.reviewStatus === 'approved' && r.documents[version.documentId]?.ownerOrgId === 'org-subcontractor')
    ensure(Object.values(r.qualityReports).some(q => q.documentVersionId === version.id) || Object.values(r.deliveries).some(d => d.documentVersionId === version.id))
  }
}
