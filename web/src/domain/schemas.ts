import * as z from 'zod'
import { actorIdSchema } from './catalog-schema'
import { errorMessages } from './errors'
import type { DomainErrorCode } from './errors'

const errorCodeSchema = z.enum(Object.keys(errorMessages) as [DomainErrorCode, ...DomainErrorCode[]])

export const SCHEMA_VERSION = 4
export const CATALOG_VERSION = 'k17-v1'
export const id = z.string().min(1).max(180)
const revision = z.number().int().nonnegative()
const iso = z.iso.datetime()
const nullableId = id.nullable()
const table = <T extends z.ZodType>(schema: T) => z.record(id, schema)
export const contentVariantSchema = z.enum(['original', 'tampered'])
export const signatureFixtureSchema = z.enum(['valid', 'missing_ecdsa', 'invalid_ecdsa', 'missing_pq', 'invalid_pq'])
export const phaseSchema = z.enum(['queued', 'validating', 'endorsed', 'ordered', 'committing', 'committed', 'waiting_network', 'rejected'])
export const activePhaseSchema = z.enum(['queued', 'validating', 'endorsed', 'ordered', 'committing'])
export const nodeSchema = z.enum(['org-subcontractor', 'org-prime', 'org-authority', 'orderer'])
export const permissionSchema = z.enum(['read_document', 'verify_integrity', 'submit_specification', 'review_prime', 'review_authority', 'create_revision', 'manage_credentials', 'produce', 'deliver', 'audit'])
export const commandSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('VERIFY_ACCESS'), versionId: id, purpose: z.literal('read_document') }),
  z.strictObject({ kind: z.literal('VERIFY_INTEGRITY'), versionId: id, contentVariant: contentVariantSchema }),
  z.strictObject({ kind: z.literal('SUBMIT_SPECIFICATION'), versionId: id, verificationId: id, contentVariant: contentVariantSchema, signatureFixture: signatureFixtureSchema }),
  z.strictObject({ kind: z.literal('APPROVE_SPECIFICATION'), versionId: id, approvalStage: z.enum(['prime', 'authority']), signatureFixture: signatureFixtureSchema }),
  z.strictObject({ kind: z.literal('REQUEST_REVISION'), versionId: id, reason: z.string().trim().min(3).max(400) }),
  z.strictObject({ kind: z.literal('REJECT_SPECIFICATION'), versionId: id, reason: z.string().trim().min(3).max(400) }),
  z.strictObject({ kind: z.literal('CREATE_REVISION'), documentId: id, previousVersionId: id }),
  z.strictObject({ kind: z.literal('REVOKE_CREDENTIAL'), credentialId: id, reason: z.string().trim().min(3).max(400) }),
  z.strictObject({ kind: z.literal('COMPLETE_PRODUCTION'), workOrderId: id, quantity: z.number().int().positive() }),
  z.strictObject({ kind: z.literal('ATTACH_QUALITY_REPORT'), lotId: id, templateId: id, signatureFixture: signatureFixtureSchema }),
  z.strictObject({ kind: z.literal('SHIP_DELIVERY'), lotId: id, deliveryId: nullableId, deliveryTemplateId: id, quantity: z.number().int().positive(), signatureFixture: signatureFixtureSchema }),
  z.strictObject({ kind: z.literal('RECEIVE_DELIVERY'), deliveryId: id }),
  z.strictObject({ kind: z.literal('ACCEPT_DELIVERY'), deliveryId: id, signatureFixture: signatureFixtureSchema }),
  z.strictObject({ kind: z.literal('REJECT_DELIVERY'), deliveryId: id, reason: z.string().trim().min(3).max(400), signatureFixture: signatureFixtureSchema }),
  z.strictObject({ kind: z.literal('PREPARE_CORRECTED_DELIVERY'), rejectedDeliveryId: id, correctedTemplateId: id }),
])
export const credentialSchema = z.strictObject({
  id, actorId: actorIdSchema, issuerOrgId: id, projectId: id, permissions: z.array(permissionSchema),
  validFrom: iso, validUntil: iso, revokedAt: iso.nullable(), revision,
})
export const versionSchema = z.strictObject({
  id, documentId: id, versionLabel: id, templateId: id, previousVersionId: nullableId,
  expectedDigestRef: id, reviewStatus: z.enum(['draft', 'awaiting_prime', 'awaiting_authority', 'approved', 'revision_requested', 'rejected', 'superseded']), revision,
})
export const documentSchema = z.strictObject({
  id, projectId: id, ownerOrgId: id, candidateVersionId: id, effectiveVersionId: nullableId, versionIds: z.array(id).min(1), revision,
})
const eventSchema = z.strictObject({
  id, runId: id, sequence: z.number().int().positive(), at: iso, kind: id, actorId: actorIdSchema,
  targetId: id, outcome: z.enum(['success', 'denied']), reasonCode: errorCodeSchema.nullable(),
  transactionId: nullableId, ledgerStatus: z.enum(['local', 'anchored']), blockId: nullableId, batchId: nullableId,
})
const signatureSchema = z.strictObject({
  id, actorId: actorIdSchema, credentialId: id, versionId: id, commandKind: id, payloadRef: id,
  ecdsaStatus: z.enum(['missing', 'valid', 'invalid']), mlDsaStatus: z.enum(['missing', 'valid', 'invalid']), createdAt: iso,
})
const accessSchema = z.strictObject({
  id, actorId: actorIdSchema, credentialId: id, credentialRevision: revision, projectId: id,
  versionId: id, purpose: z.literal('read_document'), checkedAt: iso, eventId: id,
})
const verificationSchema = z.strictObject({
  id, versionId: id, actorId: actorIdSchema, credentialId: id, credentialRevision: revision,
  contentVariant: contentVariantSchema, expectedDigestRef: id, actualDigestRef: id,
  integrityResult: z.enum(['valid', 'invalid']), checkedAt: iso, eventId: id,
})
const approvalSchema = z.strictObject({
  id, versionId: id, organizationId: id, actorId: actorIdSchema, stage: z.enum(['prime', 'authority']),
  decision: z.enum(['approved', 'revision_requested', 'rejected']), reason: z.string().nullable(),
  signatureBundleId: nullableId, transactionId: id,
})
export const actorContextSchema = z.strictObject({
  actorId: actorIdSchema, organizationId: id, credentialId: id, projectId: id,
})
export const transactionSchema = z.strictObject({
  id, runId: id, command: commandSchema, actorContext: actorContextSchema,
  resourceKeys: z.array(id).min(1), expectedRevisions: z.record(id, revision),
  idempotencyKey: id, requestKey: z.string().min(1).max(2000), signatureBundleId: nullableId,
  phase: phaseSchema, checkpoint: activePhaseSchema, resumeRequired: z.boolean(),
  failureCode: errorCodeSchema.nullable(), blockId: nullableId, createdAt: iso,
})
const workOrderSchema = z.strictObject({
  id, projectId: id, specificationDocumentId: id, approvedVersionId: nullableId,
  quantity: z.literal(10), status: z.enum(['awaiting_approval', 'ready', 'produced', 'completed']),
  lotId: nullableId, revision,
})
const lotSchema = z.strictObject({
  id, displayCode: id, workOrderId: id, specificationVersionId: id, producedQuantity: z.number().int().positive(),
  qualityReportId: nullableId, deliveryIds: z.array(id), transactionId: id, revision,
})
const qualitySchema = z.strictObject({
  id, lotId: id, documentVersionId: id, result: z.enum(['passed', 'failed']),
  verifiedBy: actorIdSchema, signatureBundleId: id, transactionId: id, revision,
})
const deliverySchema = z.strictObject({
  id, lotId: id, documentVersionId: id, deliveredQuantity: z.number().int().positive(),
  recipientOrgId: id, status: z.enum(['prepared', 'shipped', 'received', 'accepted', 'rejected']),
  previousDeliveryId: nullableId, receiptId: nullableId, decisionId: nullableId,
  preparationTransactionId: nullableId, shipmentTransactionId: nullableId, revision,
})
const receiptSchema = z.strictObject({ id, deliveryId: id, actorId: actorIdSchema, receivedAt: iso, transactionId: id })
const decisionSchema = z.strictObject({ id, deliveryId: id, actorId: actorIdSchema, decision: z.enum(['accepted', 'rejected']), reason: z.string().nullable(), signatureBundleId: id, transactionId: id })
const contractSchema = z.strictObject({
  id, projectId: id, workOrderId: id, requiredQuantity: z.literal(10),
  requiredQuality: z.literal('passed'), requiredRecipientOrgId: id, paymentRequestId: nullableId, revision,
})
const paymentSchema = z.strictObject({
  id, contractId: id, lotId: id, acceptedDeliveryId: id, acceptanceDecisionId: id, status: z.literal('triggered'), transactionId: id,
})
const blockSchema = z.strictObject({
  id, height: z.number().int().positive(), previousBlockId: nullableId, transactionIds: z.array(id).min(1),
  committedEventIds: z.array(id).min(1), committedAt: iso, mockDigestRef: id, proofBatchId: id,
})
const proofStepSchema = z.strictObject({ siblingRef: id, side: z.enum(['left', 'right']) })
const proofBatchSchema = z.strictObject({
  id, eventIds: z.array(id).min(1), leafRefs: z.array(id).min(1), rootRef: id,
  pathsByEventId: z.record(id, z.array(proofStepSchema)), anchorBlockId: id, state: z.literal('anchored'),
})
export const snapshotSchema = z.strictObject({
  session: z.strictObject({
    runId: id, scenarioStartAt: iso, logicalTick: revision,
    nextIdSequence: z.number().int().positive(), nextEventSequence: z.number().int().positive(),
    catalogVersion: z.literal(CATALOG_VERSION),
  }),
  entities: z.strictObject({
    credentials: table(credentialSchema), documents: table(documentSchema), versions: table(versionSchema),
    accessChecks: table(accessSchema), verifications: table(verificationSchema),
    signatures: table(signatureSchema), approvals: table(approvalSchema), workOrders: table(workOrderSchema),
    lots: table(lotSchema), qualityReports: table(qualitySchema), deliveries: table(deliverySchema),
    contracts: table(contractSchema), paymentRequests: table(paymentSchema),
    deliveryReceipts: table(receiptSchema), deliveryDecisions: table(decisionSchema),
  }),
  transactions: table(transactionSchema), transactionIds: z.array(id),
  auditEvents: table(eventSchema), eventIds: z.array(id), blocks: table(blockSchema), blockIds: z.array(id),
  proofBatches: table(proofBatchSchema),
  networkAvailability: z.record(nodeSchema, z.boolean()),
  appliedOperationKeys: z.record(id, id),
})
// Keep historical storage keys/event kinds so existing IDs and Merkle proofs stay valid.
// PaymentRequest now represents an automatic contract trigger, with no finance approval.
export const legacySnapshotV3Schema = snapshotSchema.extend({
  entities: snapshotSchema.shape.entities.extend({
    paymentRequests: table(paymentSchema.extend({ status: z.literal('awaiting_finance') })),
  }),
})
// Exact P4 shape: old data is checked before proof fields are reconstructed.
export const legacySnapshotV2Schema = legacySnapshotV3Schema.omit({ proofBatches: true }).extend({
  auditEvents: table(eventSchema.omit({ batchId: true })), blocks: table(blockSchema.omit({ proofBatchId: true })),
})
export type AuditEvent = z.infer<typeof eventSchema>
export type ProofBatch = z.infer<typeof proofBatchSchema>
export type ProofStep = z.infer<typeof proofStepSchema>
export type Snapshot = z.infer<typeof snapshotSchema>
export type Command = z.infer<typeof commandSchema>
export type CommandKind = Command['kind']
export type ActorContext = z.infer<typeof actorContextSchema>
export type Credential = z.infer<typeof credentialSchema>
export type Transaction = z.infer<typeof transactionSchema>
export type Phase = z.infer<typeof phaseSchema>
export type NodeId = z.infer<typeof nodeSchema>
export type Permission = z.infer<typeof permissionSchema>
export type Variant = z.infer<typeof contentVariantSchema>
export type SignatureFixture = z.infer<typeof signatureFixtureSchema>
