import * as z from 'zod'
import type { Catalog } from '@/domain/catalog-schema'
import { SCHEMA_VERSION, legacySnapshotV2Schema, legacySnapshotV3Schema } from '@/domain/schemas'
import { anchorProof, proofBatchId } from '@/domain/audit-proof'
import { validateSnapshot } from '@/domain/validate-snapshot'
import type { Snapshot } from '@/domain/schemas'

function upgradePayments(records: z.infer<typeof legacySnapshotV3Schema>['entities']['paymentRequests']) {
  return Object.fromEntries(Object.entries(records).map(([id, payment]) => [id, { ...payment, status: 'triggered' as const }]))
}

const envelopeSchema = z.strictObject({ version: z.number().int(), state: z.strictObject({ snapshot: z.unknown() }) })
export type ReadOutcome = 'empty' | 'loaded' | 'corrupt' | 'unsupported' | 'unavailable'
export function decodeSnapshot(raw: string, catalog: Catalog):
  { ok: true; snapshot: Snapshot } | { ok: false; reason: 'corrupt' | 'unsupported' } {
  try {
    const envelope = envelopeSchema.safeParse(JSON.parse(raw))
    if (!envelope.success) return { ok: false, reason: 'corrupt' }
    if (![1, 2, 3, SCHEMA_VERSION].includes(envelope.data.version)) return { ok: false, reason: 'unsupported' }
    let snapshot = envelope.data.state.snapshot
    if (envelope.data.version === 1) {
      // P2/P3 never wrote supply records. Preserve every existing document, event and pending transaction.
      const legacy = z.object({ entities: z.object({ lots: z.record(z.string(), z.never()), qualityReports: z.record(z.string(), z.never()), deliveries: z.record(z.string(), z.never()), paymentRequests: z.record(z.string(), z.never()) }).passthrough() }).passthrough().safeParse(snapshot)
      if (!legacy.success || 'deliveryReceipts' in legacy.data.entities || 'deliveryDecisions' in legacy.data.entities) return { ok: false, reason: 'corrupt' }
      snapshot = { ...legacy.data, entities: { ...legacy.data.entities, deliveryReceipts: {}, deliveryDecisions: {} } }
    }
    if (envelope.data.version < 3) {
      const legacy = legacySnapshotV2Schema.safeParse(snapshot)
      if (!legacy.success) return { ok: false, reason: 'corrupt' }
      const upgraded: Snapshot = { ...legacy.data,
        entities: { ...legacy.data.entities, paymentRequests: upgradePayments(legacy.data.entities.paymentRequests) },
        proofBatches: {},
        auditEvents: Object.fromEntries(Object.entries(legacy.data.auditEvents).map(([id, event]) => [id, { ...event, batchId: null }])),
        blocks: Object.fromEntries(Object.entries(legacy.data.blocks).map(([id, block]) => [id, { ...block, proofBatchId: proofBatchId(id) }])),
      }
      for (const blockId of upgraded.blockIds) anchorProof(upgraded, blockId)
      snapshot = upgraded
    }
    if (envelope.data.version === 3) {
      const legacy = legacySnapshotV3Schema.safeParse(snapshot)
      if (!legacy.success) return { ok: false, reason: 'corrupt' }
      // Only the business status changes; immutable events, blocks and proofs are preserved.
      snapshot = { ...legacy.data, entities: { ...legacy.data.entities, paymentRequests: upgradePayments(legacy.data.entities.paymentRequests) } }
    }
    const result = validateSnapshot(snapshot, catalog)
    return result.ok ? { ok: true, snapshot: result.snapshot } : { ok: false, reason: 'corrupt' }
  } catch { return { ok: false, reason: 'corrupt' } }
}
