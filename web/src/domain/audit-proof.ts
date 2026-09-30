import type { AuditEvent, ProofBatch, ProofStep, Snapshot } from './schemas'

// Stable presentation references, deliberately not cryptographic hashes.
function reference(value: string) {
  let result = 2166136261
  for (const char of value) result = Math.imul(result ^ char.charCodeAt(0), 16777619)
  return (result >>> 0).toString(16).padStart(8, '0')
}
function leaf(event: AuditEvent) {
  // Excludes anchoring fields to avoid a root → block → event → root cycle.
  return 'leaf:' + reference(JSON.stringify([event.id, event.runId, event.sequence, event.at, event.kind,
    event.actorId, event.targetId, event.outcome, event.reasonCode, event.transactionId]))
}
function parent(left: string, right: string) { return 'node:' + reference(JSON.stringify([left, right])) }
export function proofBatchId(blockId: string) { return 'proof:' + blockId }
export function createProofBatch(events: AuditEvent[], blockId: string): ProofBatch {
  if (!events.length || new Set(events.map(event => event.id)).size !== events.length) throw new Error('Kanıt grubu boş veya tekrarlı olamaz.')
  const leafRefs = events.map(leaf)
  const levels: string[][] = [leafRefs]
  while (levels.at(-1)!.length > 1) {
    const current = levels.at(-1)!
    const next: string[] = []
    for (let i = 0; i < current.length; i += 2) next.push(parent(current[i]!, current[i + 1] ?? current[i]!))
    levels.push(next)
  }
  const pathsByEventId: Record<string, ProofStep[]> = {}
  events.forEach((event, index) => {
    let position = index
    pathsByEventId[event.id] = levels.slice(0, -1).map(level => {
      const side = position % 2 === 0 ? 'right' : 'left'
      const siblingRef = level[side === 'right' ? position + 1 : position - 1] ?? level[position]!
      position = Math.floor(position / 2)
      return { siblingRef, side }
    })
  })
  return { id: proofBatchId(blockId), eventIds: events.map(event => event.id), leafRefs,
    rootRef: levels.at(-1)![0]!, pathsByEventId, anchorBlockId: blockId, state: 'anchored' }
}
export function foldProof(leafRef: string, path: ProofStep[]) {
  return path.reduce((value, step) => step.side === 'left' ? parent(step.siblingRef, value) : parent(value, step.siblingRef), leafRef)
}
export function anchorProof(state: Snapshot, blockId: string) {
  const block = state.blocks[blockId]!
  const batch = createProofBatch(block.committedEventIds.map(id => state.auditEvents[id]!), blockId)
  state.proofBatches[batch.id] = batch
  block.proofBatchId = batch.id
  for (const eventId of batch.eventIds) state.auditEvents[eventId]!.batchId = batch.id
}
export function verifyAuditProof(state: Snapshot, eventId: string): 'local' | 'valid' | 'invalid' {
  const event = state.auditEvents[eventId]
  if (!event) return 'invalid'
  if (event.ledgerStatus === 'local') return event.blockId === null && event.batchId === null ? 'local' : 'invalid'
  const batch = event.batchId && state.proofBatches[event.batchId]
  const block = event.blockId && state.blocks[event.blockId]
  if (!batch || !block || batch.anchorBlockId !== block.id || block.proofBatchId !== batch.id || batch.id !== proofBatchId(block.id) ||
    JSON.stringify(batch.eventIds) !== JSON.stringify(block.committedEventIds) || new Set(batch.eventIds).size !== batch.eventIds.length || !batch.eventIds.includes(eventId)) return 'invalid'
  const events = batch.eventIds.map(id => state.auditEvents[id])
  if (events.some(item => !item || item.batchId !== batch.id || item.blockId !== block.id || item.ledgerStatus !== 'anchored' ||
    !item.transactionId || !block.transactionIds.includes(item.transactionId) || state.transactions[item.transactionId]?.phase !== 'committed')) return 'invalid'
  const expected = createProofBatch(events as AuditEvent[], block.id)
  if (batch.state !== 'anchored' || batch.rootRef !== expected.rootRef || JSON.stringify(batch.leafRefs) !== JSON.stringify(expected.leafRefs) ||
    Object.keys(batch.pathsByEventId).length !== batch.eventIds.length) return 'invalid'
  for (const id of batch.eventIds) if (JSON.stringify(batch.pathsByEventId[id]) !== JSON.stringify(expected.pathsByEventId[id])) return 'invalid'
  return foldProof(leaf(event), batch.pathsByEventId[eventId]!) === batch.rootRef ? 'valid' : 'invalid'
}
