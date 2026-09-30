import { catalog } from './catalog'
import { CATALOG_VERSION, snapshotSchema } from '@/domain/schemas'
import type { Snapshot, Permission } from '@/domain/schemas'

export function createInitialState(runId: string, scenarioStartAt: string): Snapshot {
  const start = new Date(scenarioStartAt).getTime()
  const credentials: Snapshot['entities']['credentials'] = {}
  for (const actor of catalog.actors) {
    if (!actor.organizationId) continue
    const permissions: Permission[] = actor.id === 'actor-auditor' ? ['audit'] : ['read_document', 'verify_integrity', 'audit']
    if (actor.organizationId === 'org-subcontractor') permissions.push('submit_specification', 'create_revision', 'produce')
    if (actor.id === 'actor-reviewer') permissions.push('review_prime', 'deliver')
    if (actor.id === 'actor-authority') permissions.push('review_authority', 'manage_credentials')
    const id = 'credential-' + actor.id
    credentials[id] = { id, actorId: actor.id, issuerOrgId: 'org-authority', projectId: 'project-k17', permissions,
      validFrom: new Date(start - 86400000).toISOString(), validUntil: new Date(start + 365 * 86400000).toISOString(),
      revokedAt: null, revision: 0 }
  }
  return snapshotSchema.parse({
    session: { runId, scenarioStartAt, logicalTick: 0, nextIdSequence: 1, nextEventSequence: 1, catalogVersion: CATALOG_VERSION },
    entities: {
      credentials,
      documents: {
        'doc-specification': { id: 'doc-specification', projectId: 'project-k17', ownerOrgId: 'org-subcontractor',
          candidateVersionId: 'version-spec-1-0', effectiveVersionId: null, versionIds: ['version-spec-1-0'], revision: 0 },
        'doc-contract': { id: 'doc-contract', projectId: 'project-k17', ownerOrgId: 'org-prime',
          candidateVersionId: 'version-contract-1-0', effectiveVersionId: 'version-contract-1-0', versionIds: ['version-contract-1-0'], revision: 0 },
      },
      versions: {
        'version-spec-1-0': { id: 'version-spec-1-0', documentId: 'doc-specification', versionLabel: '1.0', templateId: 'template-spec-original',
          previousVersionId: null, expectedDigestRef: 'digest-spec-original-1-0', reviewStatus: 'draft', revision: 0 },
        'version-contract-1-0': { id: 'version-contract-1-0', documentId: 'doc-contract', versionLabel: '1.0', templateId: 'template-contract',
          previousVersionId: null, expectedDigestRef: 'digest-contract-1-0', reviewStatus: 'approved', revision: 0 },
      },
      accessChecks: {}, verifications: {}, signatures: {}, approvals: {}, lots: {}, qualityReports: {}, deliveries: {}, paymentRequests: {}, deliveryReceipts: {}, deliveryDecisions: {},
      workOrders: { 'work-order-017': { id: 'work-order-017', projectId: 'project-k17', specificationDocumentId: 'doc-specification',
        approvedVersionId: null, quantity: 10, status: 'awaiting_approval', lotId: null, revision: 0 } },
      contracts: { 'contract-k17': { id: 'contract-k17', projectId: 'project-k17', workOrderId: 'work-order-017',
        requiredQuantity: 10, requiredQuality: 'passed', requiredRecipientOrgId: 'org-prime', paymentRequestId: null, revision: 0 } },
    },
    transactions: {}, transactionIds: [], auditEvents: {}, eventIds: [], blocks: {}, blockIds: [], proofBatches: {},
    networkAvailability: { 'org-subcontractor': true, 'org-prime': true, 'org-authority': true, orderer: true },
    appliedOperationKeys: {},
  })
}
