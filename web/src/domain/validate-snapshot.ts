import type { Catalog } from './catalog-schema'
import { snapshotSchema } from './schemas'
import type { Snapshot } from './schemas'
import { isPending, resourceRevisions, signatureVersionId } from './engine'
import { isSupplyCommand } from './supply'
import { documentMetadata } from './evidence'
import { validateSupply } from './validate-supply'
import { verifyAuditProof } from './audit-proof'

export function validateSnapshot(input: unknown, catalog: Catalog): { ok: true; snapshot: Snapshot } | { ok: false; reason: string } {
  const parsed = snapshotSchema.safeParse(input)
  if (!parsed.success) return { ok: false, reason: 'Kayıt biçimi beklenen şemaya uymuyor.' }
  const s = parsed.data
  try {
    const ensure = (value: unknown) => { if (!value) throw new Error('Kayıt ilişkileri veya süreç durumu tutarsız.') }
    const orgs = new Set<string>(catalog.organizations.map(item => item.id))
    const actors = new Set(catalog.actors.map(item => item.id))
    const project = catalog.project.id
    const refs = s.entities
    for (const records of [...Object.values(refs), s.transactions, s.auditEvents, s.blocks, s.proofBatches]) {
      for (const [key, record] of Object.entries(records)) ensure(key === record.id)
    }
    ensure(refs.documents['doc-specification'] && refs.documents['doc-contract'] && refs.workOrders['work-order-017'] && refs.contracts['contract-k17'])
    const ordered = (ids: string[], table: Record<string, unknown>) => {
      ensure(new Set(ids).size === ids.length && ids.length === Object.keys(table).length && ids.every(id => Object.hasOwn(table, id)))
    }
    ordered(s.eventIds, s.auditEvents)
    ordered(s.transactionIds, s.transactions)
    ordered(s.blockIds, s.blocks)
    for (const credential of Object.values(refs.credentials)) {
      ensure(actors.has(credential.actorId) && credential.issuerOrgId === 'org-authority' && credential.projectId === project)
      ensure(credential.validFrom < credential.validUntil)
    }
    for (const doc of Object.values(refs.documents)) {
      ensure(documentMetadata(s, catalog, doc.id) && doc.projectId === project && orgs.has(doc.ownerOrgId))
      ensure(new Set(doc.versionIds).size === doc.versionIds.length && doc.versionIds.includes(doc.candidateVersionId))
      for (const id of doc.versionIds) ensure(refs.versions[id]?.documentId === doc.id)
      if (doc.effectiveVersionId) ensure(doc.versionIds.includes(doc.effectiveVersionId) && refs.versions[doc.effectiveVersionId]?.reviewStatus === 'approved')
    }
    for (const version of Object.values(refs.versions)) {
      const doc = refs.documents[version.documentId]
      ensure(doc?.versionIds.includes(version.id))
      if (version.previousVersionId) ensure(version.previousVersionId !== version.id && refs.versions[version.previousVersionId]?.documentId === doc!.id &&
        doc!.versionIds.indexOf(version.previousVersionId) < doc!.versionIds.indexOf(version.id))
      if (version.reviewStatus === 'approved' && doc?.id === 'doc-specification') {
        ensure(['prime', 'authority'].every(stage => Object.values(refs.approvals).some(a => a.versionId === version.id && a.stage === stage && a.decision === 'approved')))
      }
    }
    for (const check of Object.values(refs.accessChecks)) {
      ensure(refs.versions[check.versionId] && refs.credentials[check.credentialId]?.actorId === check.actorId && check.projectId === project)
      const event = s.auditEvents[check.eventId]
      ensure(event?.kind === 'access_granted' && event.actorId === check.actorId && event.targetId === check.versionId && check.credentialRevision <= refs.credentials[check.credentialId]!.revision)
    }
    for (const check of Object.values(refs.verifications)) {
      ensure(refs.versions[check.versionId] && refs.credentials[check.credentialId]?.actorId === check.actorId && s.auditEvents[check.eventId])
      ensure(check.expectedDigestRef === refs.versions[check.versionId]!.expectedDigestRef && check.credentialRevision <= refs.credentials[check.credentialId]!.revision)
      ensure((check.integrityResult === 'valid') === (check.actualDigestRef === check.expectedDigestRef))
      ensure((check.contentVariant === 'original') === (check.integrityResult === 'valid'))
      const event = s.auditEvents[check.eventId]!
      ensure(event.actorId === check.actorId && event.targetId === check.versionId && event.kind === (check.integrityResult === 'valid' ? 'integrity_passed' : 'integrity_failed'))
    }
    for (const signature of Object.values(refs.signatures)) {
      const tx = Object.values(s.transactions).find(item => item.signatureBundleId === signature.id)
      ensure(tx && (refs.versions[signature.versionId] || (isSupplyCommand(tx.command) && tx.phase !== 'committed' && signature.versionId === signatureVersionId(s, tx.command))) && refs.credentials[signature.credentialId]?.actorId === signature.actorId)
    }
    const approvalKeys = new Set<string>()
    for (const approval of Object.values(refs.approvals)) {
      ensure(refs.versions[approval.versionId] && actors.has(approval.actorId) && s.transactions[approval.transactionId]?.phase === 'committed')
      ensure(approval.organizationId === (approval.stage === 'prime' ? 'org-prime' : 'org-authority'))
      const key = approval.versionId + ':' + approval.stage
      ensure(!approvalKeys.has(key)); approvalKeys.add(key)
      if (approval.signatureBundleId) ensure(refs.signatures[approval.signatureBundleId])
    }
    for (const work of Object.values(refs.workOrders)) {
      ensure(work.projectId === project && refs.documents[work.specificationDocumentId])
      if (work.status !== 'awaiting_approval') ensure(work.approvedVersionId && refs.versions[work.approvedVersionId]?.reviewStatus === 'approved')
      if (work.lotId) ensure(refs.lots[work.lotId]?.workOrderId === work.id)
    }
    for (const lot of Object.values(refs.lots)) {
      ensure(refs.workOrders[lot.workOrderId]?.lotId === lot.id && refs.versions[lot.specificationVersionId]?.reviewStatus === 'approved')
      if (lot.qualityReportId) ensure(refs.qualityReports[lot.qualityReportId]?.lotId === lot.id)
      ensure(lot.deliveryIds.every(id => refs.deliveries[id]?.lotId === lot.id))
    }
    for (const quality of Object.values(refs.qualityReports)) ensure(refs.lots[quality.lotId] && refs.versions[quality.documentVersionId] && refs.signatures[quality.signatureBundleId] && s.transactions[quality.transactionId])
    for (const delivery of Object.values(refs.deliveries)) {
      ensure(refs.lots[delivery.lotId] && refs.versions[delivery.documentVersionId] && orgs.has(delivery.recipientOrgId))
      if (delivery.previousDeliveryId) ensure(refs.deliveries[delivery.previousDeliveryId]?.lotId === delivery.lotId && refs.deliveries[delivery.previousDeliveryId]?.status === 'rejected')
    }
    for (const contract of Object.values(refs.contracts)) {
      ensure(contract.projectId === project && refs.workOrders[contract.workOrderId] && orgs.has(contract.requiredRecipientOrgId))
      if (contract.paymentRequestId) ensure(refs.paymentRequests[contract.paymentRequestId]?.contractId === contract.id)
    }
    const paidContracts = new Set<string>()
    for (const payment of Object.values(refs.paymentRequests)) {
      ensure(!paidContracts.has(payment.contractId)); paidContracts.add(payment.contractId)
      ensure(refs.contracts[payment.contractId]?.paymentRequestId === payment.id && refs.lots[payment.lotId] &&
        refs.deliveries[payment.acceptedDeliveryId]?.status === 'accepted' && s.transactions[payment.transactionId]?.phase === 'committed')
    }
    validateSupply(s, ensure)
    const reservations = new Set<string>()
    for (const tx of Object.values(s.transactions)) {
      ensure(tx.runId === s.session.runId && actors.has(tx.actorContext.actorId) && tx.actorContext.projectId === project)
      ensure(catalog.actors.find(a => a.id === tx.actorContext.actorId)?.organizationId === tx.actorContext.organizationId)
      ensure(refs.credentials[tx.actorContext.credentialId]?.actorId === tx.actorContext.actorId)
      ensure(tx.command.kind !== 'VERIFY_ACCESS' && tx.command.kind !== 'VERIFY_INTEGRITY')
      const command = tx.command
      const version = 'versionId' in command ? refs.versions[command.versionId] : undefined
      if ('versionId' in command) ensure(version)
      if ('verificationId' in command) ensure(refs.verifications[command.verificationId])
      const expectedKeys = Object.keys(resourceRevisions(s, command))
      ensure(expectedKeys.length === tx.resourceKeys.length && expectedKeys.every(key => tx.resourceKeys.includes(key) && Object.hasOwn(tx.expectedRevisions, key)))
      ensure(Object.keys(tx.expectedRevisions).length === expectedKeys.length)
      if (command.kind === 'REVOKE_CREDENTIAL') ensure(refs.credentials[command.credentialId])
      if (command.kind === 'CREATE_REVISION') ensure(refs.documents[command.documentId]?.versionIds.includes(command.previousVersionId))
      if ('signatureFixture' in command) {
        const signature = tx.signatureBundleId && refs.signatures[tx.signatureBundleId]
        ensure(signature && signature.payloadRef === tx.idempotencyKey && signature.actorId === tx.actorContext.actorId &&
          signature.credentialId === tx.actorContext.credentialId && signature.versionId === signatureVersionId(s, command) &&
          signature.commandKind === command.kind && signature.ecdsaStatus === 'valid' && signature.mlDsaStatus === 'valid')
      } else ensure(tx.signatureBundleId === null)
      if (isPending(tx)) for (const key of tx.resourceKeys) { ensure(!reservations.has(key)); reservations.add(key) }
      if (tx.phase === 'committed') ensure(tx.blockId && s.blocks[tx.blockId]?.transactionIds.includes(tx.id) && s.appliedOperationKeys[tx.idempotencyKey] === tx.id)
      else ensure(tx.blockId === null)
      if (tx.phase === 'waiting_network') ensure(tx.resumeRequired)
    }
    for (const [key, txId] of Object.entries(s.appliedOperationKeys)) ensure(s.transactions[txId]?.phase === 'committed' && s.transactions[txId]?.idempotencyKey === key)
    let lastSequence = 0
    for (const id of s.eventIds) {
      const event = s.auditEvents[id]!
      ensure(event.sequence > lastSequence && event.runId === s.session.runId && actors.has(event.actorId))
      lastSequence = event.sequence
      if (event.transactionId) ensure(s.transactions[event.transactionId])
      if (event.ledgerStatus === 'anchored') ensure(event.blockId && s.blocks[event.blockId]?.committedEventIds.includes(id) && event.transactionId && s.transactions[event.transactionId]?.blockId === event.blockId)
      else ensure(event.blockId === null && event.batchId === null)
      ensure(verifyAuditProof(s, id) !== 'invalid')
    }
    ensure(s.session.nextEventSequence > lastSequence && s.session.logicalTick >= lastSequence)
    ensure(Object.keys(s.proofBatches).length === s.blockIds.length)
    s.blockIds.forEach((id, index) => {
      const block = s.blocks[id]!
      ensure(block.height === index + 1 && block.previousBlockId === (s.blockIds[index - 1] ?? null))
      ensure(block.transactionIds.every(txId => s.transactions[txId]?.blockId === id))
      ensure(block.committedEventIds.every(eventId => s.auditEvents[eventId]?.blockId === id))
      ensure(s.proofBatches[block.proofBatchId]?.anchorBlockId === id)
      ensure(new Set(block.transactionIds).size === block.transactionIds.length)
      ensure(new Set(block.committedEventIds).size === block.committedEventIds.length)
    })
    const generatedIds = [...Object.values(refs).flatMap(t => Object.keys(t)), ...s.eventIds, ...s.transactionIds, ...s.blockIds].filter(id => id.startsWith(s.session.runId + ':'))
    ensure(generatedIds.every(id => Number(id.split(':').at(-1)) < s.session.nextIdSequence))
    return { ok: true, snapshot: s }
  } catch {
    return { ok: false, reason: 'Kayıt ilişkileri veya süreç durumu tutarsız.' }
  }
}
