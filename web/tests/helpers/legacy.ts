import type { Snapshot } from '@/domain/schemas'

export function legacySnapshotV3(state: Snapshot) {
  const legacy = structuredClone(state)
  return { ...legacy, entities: { ...legacy.entities,
    paymentRequests: Object.fromEntries(Object.entries(legacy.entities.paymentRequests).map(([id, payment]) => [id, { ...payment, status: 'awaiting_finance' }])),
  } }
}

export function legacySnapshot(state: Snapshot, version: 1 | 2 = 2) {
  const legacy = legacySnapshotV3(state)
  const without = (value: object, keys: string[]) => Object.fromEntries(Object.entries(value).filter(([key]) => !keys.includes(key)))
  return { ...without(legacy, ['proofBatches']),
    entities: without(legacy.entities, version === 1 ? ['deliveryReceipts', 'deliveryDecisions'] : []),
    auditEvents: Object.fromEntries(Object.entries(legacy.auditEvents).map(([id, event]) => [id, without(event, ['batchId'])])),
    blocks: Object.fromEntries(Object.entries(legacy.blocks).map(([id, block]) => [id, without(block, ['proofBatchId'])])),
  }
}
