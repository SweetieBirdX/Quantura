import { nextId } from './records'
import { anchorProof, proofBatchId } from './audit-proof'
export { nextId } from './records'
import { isSupplyCommand, supplyTarget, supplyResources, supplySignatureVersion, checkSupply, commitSupply } from './supply'
import { commandSchema } from './schemas'
import type { ActorContext, Command, NodeId, Phase, SignatureFixture, Snapshot, Transaction } from './schemas'
import type { ActorId, Catalog } from './catalog-schema'
import type { CommandResult, DomainErrorCode } from './errors'
import { evaluatePermission, hasAccess, requiredPermission, scenarioTime } from './permissions'

export function isPending(tx: Transaction) { return tx.phase !== 'committed' && tx.phase !== 'rejected' }
export function targetId(command: Command) {
  if (isSupplyCommand(command)) return supplyTarget(command)
  if ('versionId' in command) return command.versionId
  if ('documentId' in command) return command.documentId
  return command.credentialId
}
function appendEvent(state: Snapshot, actorId: ActorId, kind: string, target: string, code: DomainErrorCode | null = null, transactionId: string | null = null) {
  const id = nextId(state, 'event')
  state.session.logicalTick++
  state.auditEvents[id] = { id, runId: state.session.runId, sequence: state.session.nextEventSequence++, at: scenarioTime(state),
    kind, actorId, targetId: target, outcome: code ? 'denied' : 'success', reasonCode: code,
    transactionId, ledgerStatus: 'local', blockId: null, batchId: null }
  state.eventIds.push(id)
  return id
}
function denied(state: Snapshot, actorId: ActorId, target: string, code: DomainErrorCode, kind = 'command_denied'): { snapshot: Snapshot; result: CommandResult } {
  const snapshot = structuredClone(state)
  const eventId = appendEvent(snapshot, actorId, kind, target, code)
  return { snapshot, result: { kind: 'denied', code, eventId } }
}
export function signatureStatuses(fixture: SignatureFixture) {
  return {
    ecdsaStatus: fixture === 'missing_ecdsa' ? 'missing' : fixture === 'invalid_ecdsa' ? 'invalid' : 'valid',
    mlDsaStatus: fixture === 'missing_pq' ? 'missing' : fixture === 'invalid_pq' ? 'invalid' : 'valid',
  } as const
}
export function resourceRevisions(state: Snapshot, command: Command): Record<string, number> {
  if (isSupplyCommand(command)) return supplyResources(state, command)
  if (command.kind === 'REVOKE_CREDENTIAL') return { ['credential/' + command.credentialId]: state.entities.credentials[command.credentialId]!.revision }
  const docId = command.kind === 'CREATE_REVISION' ? command.documentId : state.entities.versions[command.versionId]!.documentId
  const result: Record<string, number> = { ['document/' + docId]: state.entities.documents[docId]!.revision }
  if (command.kind === 'APPROVE_SPECIFICATION' && command.approvalStage === 'authority') result['work/work-order-017'] = state.entities.workOrders['work-order-017']!.revision
  return result
}
function currentRevision(state: Snapshot, key: string) {
  const [type, id] = key.split('/')
  if (!id) return undefined
  if (type === 'document') return state.entities.documents[id]?.revision
  if (type === 'credential') return state.entities.credentials[id]?.revision
  if (type === 'work') return state.entities.workOrders[id]?.revision
  if (type === 'lot') return state.entities.lots[id]?.revision
  if (type === 'delivery') return state.entities.deliveries[id]?.revision
  if (type === 'contract') return state.entities.contracts[id]?.revision
  return undefined
}
export function signatureVersionId(state: Snapshot, command: Command) {
  return isSupplyCommand(command) ? supplySignatureVersion(state, command) : 'versionId' in command ? command.versionId : undefined
}
export function requiredNodes(command: Command): NodeId[] {
  if (['APPROVE_SPECIFICATION', 'REQUEST_REVISION', 'REJECT_SPECIFICATION', 'REVOKE_CREDENTIAL'].includes(command.kind)) return ['org-prime', 'org-authority', 'orderer']
  return ['org-subcontractor', 'org-prime', 'orderer']
}
export function checkCommand(state: Snapshot, command: Command, context: ActorContext): DomainErrorCode | null {
  if (isSupplyCommand(command)) return checkSupply(state, command, context)
  if (command.kind === 'REVOKE_CREDENTIAL') {
    const credential = state.entities.credentials[command.credentialId]
    if (!credential) return 'TARGET_UNKNOWN'
    if (credential.projectId !== context.projectId) return 'PROJECT_MISMATCH'
    return credential.revokedAt ? 'STATE_CONFLICT' : null
  }
  if (command.kind === 'CREATE_REVISION') {
    const doc = state.entities.documents[command.documentId]
    const previous = state.entities.versions[command.previousVersionId]
    if (!doc || !previous || previous.documentId !== doc.id) return 'TARGET_UNKNOWN'
    if (doc.id !== 'doc-specification' || doc.candidateVersionId !== previous.id) return 'STALE_VERSION'
    if (!['revision_requested', 'rejected'].includes(previous.reviewStatus) || state.entities.workOrders['work-order-017']!.status !== 'awaiting_approval') return 'STATE_CONFLICT'
    return null
  }
  const version = state.entities.versions[command.versionId]
  const doc = version && state.entities.documents[version.documentId]
  if (!version || !doc) return 'TARGET_UNKNOWN'
  if (doc.projectId !== context.projectId) return 'PROJECT_MISMATCH'
  if (command.kind === 'VERIFY_ACCESS') return null
  if (!hasAccess(state, context, version.id)) return 'ACCESS_REQUIRED'
  if (doc.candidateVersionId !== version.id) return 'STALE_VERSION'
  if (command.kind === 'VERIFY_INTEGRITY') return null
  if (doc.id !== 'doc-specification') return 'STATE_CONFLICT'
  if (command.kind === 'SUBMIT_SPECIFICATION') {
    if (version.reviewStatus !== 'draft') return 'STATE_CONFLICT'
    const check = state.entities.verifications[command.verificationId]
    const credential = state.entities.credentials[context.credentialId]!
    if (!check || check.actorId !== context.actorId || check.versionId !== version.id || check.contentVariant !== command.contentVariant ||
      check.credentialId !== credential.id || check.credentialRevision !== credential.revision ||
      check.expectedDigestRef !== version.expectedDigestRef || check.actualDigestRef !== version.expectedDigestRef || check.integrityResult !== 'valid') return 'INTEGRITY_REQUIRED'
    return command.signatureFixture === 'valid' ? null : 'SIGNATURE_INVALID'
  }
  if (!['awaiting_prime', 'awaiting_authority'].includes(version.reviewStatus)) return 'STATE_CONFLICT'
  if (command.kind === 'APPROVE_SPECIFICATION') {
    const expectedStatus = command.approvalStage === 'prime' ? 'awaiting_prime' : 'awaiting_authority'
    if (version.reviewStatus !== expectedStatus) return 'STATE_CONFLICT'
    if (command.approvalStage === 'authority' && !Object.values(state.entities.approvals).some(item => item.versionId === version.id && item.stage === 'prime' && item.decision === 'approved')) return 'STATE_CONFLICT'
    return command.signatureFixture === 'valid' ? null : 'SIGNATURE_INVALID'
  }
  return null
}
export function submitCommand(state: Snapshot, catalog: Catalog, actorId: ActorId, input: unknown): { snapshot: Snapshot; result: CommandResult } {
  const parsed = commandSchema.safeParse(input)
  if (!parsed.success) return { snapshot: state, result: { kind: 'denied', code: 'INVALID_COMMAND', eventId: null } }
  const command = parsed.data
  const target = targetId(command)
  const permission = evaluatePermission(state, catalog, actorId, requiredPermission(command, state))
  if (!permission.ok) return denied(state, actorId, target, permission.code, command.kind === 'VERIFY_ACCESS' ? 'access_denied' : 'command_denied')
  const context = permission.context
  const requestKey = actorId + ':' + JSON.stringify(command)
  const previous = Object.values(state.transactions).find(tx => tx.requestKey === requestKey && tx.phase !== 'rejected')
  if (previous) return { snapshot: state, result: { kind: 'existing', transactionId: previous.id, eventIds: [] } }
  const error = checkCommand(state, command, context)
  if (error) return denied(state, actorId, target, error, error === 'SIGNATURE_INVALID' ? 'signature_failed' : 'command_denied')
  const snapshot = structuredClone(state)
  const credential = snapshot.entities.credentials[context.credentialId]!
  if (command.kind === 'VERIFY_ACCESS') {
    const eventId = appendEvent(snapshot, actorId, 'access_granted', target)
    const id = nextId(snapshot, 'access')
    snapshot.entities.accessChecks[id] = { id, actorId, credentialId: credential.id, credentialRevision: credential.revision,
      projectId: context.projectId, versionId: command.versionId, purpose: command.purpose, checkedAt: scenarioTime(snapshot), eventId }
    return { snapshot, result: { kind: 'applied', eventIds: [eventId] } }
  }
  if (command.kind === 'VERIFY_INTEGRITY') {
    const valid = command.contentVariant === 'original'
    const eventId = appendEvent(snapshot, actorId, valid ? 'integrity_passed' : 'integrity_failed', target, valid ? null : 'INTEGRITY_INVALID')
    const id = nextId(snapshot, 'verification')
    const digest = snapshot.entities.versions[command.versionId]!.expectedDigestRef
    snapshot.entities.verifications[id] = { id, versionId: command.versionId, actorId, credentialId: credential.id, credentialRevision: credential.revision,
      contentVariant: command.contentVariant, expectedDigestRef: digest, actualDigestRef: valid ? digest : digest + '-changed',
      integrityResult: valid ? 'valid' : 'invalid', checkedAt: scenarioTime(snapshot), eventId }
    return { snapshot, result: valid ? { kind: 'applied', eventIds: [eventId] } : { kind: 'denied', code: 'INTEGRITY_INVALID', eventId } }
  }
  const expectedRevisions = resourceRevisions(snapshot, command)
  const resourceKeys = Object.keys(expectedRevisions)
  if (Object.values(snapshot.transactions).some(tx => isPending(tx) && tx.resourceKeys.some(key => resourceKeys.includes(key)))) {
    return { snapshot: state, result: { kind: 'denied', code: 'RESOURCE_BUSY', eventId: null } }
  }
  const idempotencyKey = [state.session.runId, command.kind, target, ...Object.values(expectedRevisions), 'approvalStage' in command ? command.approvalStage : ''].join(':')
  let signatureBundleId: string | null = null
  if ('signatureFixture' in command) {
    signatureBundleId = nextId(snapshot, 'signature')
    snapshot.entities.signatures[signatureBundleId] = { id: signatureBundleId, actorId, credentialId: credential.id, versionId: signatureVersionId(snapshot, command)!,
      commandKind: command.kind, payloadRef: idempotencyKey, ...signatureStatuses(command.signatureFixture), createdAt: scenarioTime(snapshot) }
  }
  const id = nextId(snapshot, 'tx')
  snapshot.transactions[id] = { id, runId: snapshot.session.runId, command, actorContext: context, resourceKeys, expectedRevisions,
    idempotencyKey, requestKey, signatureBundleId, phase: 'queued', checkpoint: 'queued', resumeRequired: false,
    failureCode: null, blockId: null, createdAt: scenarioTime(snapshot) }
  snapshot.transactionIds.push(id)
  return { snapshot, result: { kind: 'queued', transactionId: id } }
}
function commitBusiness(state: Snapshot, tx: Transaction): string[] {
  const { command, actorContext: context } = tx
  if (isSupplyCommand(command)) return commitSupply(state, tx, command).map(event => appendEvent(state, context.actorId, event.kind, event.target, null, tx.id))
  let eventKind: string
  if (command.kind === 'REVOKE_CREDENTIAL') {
    const credential = state.entities.credentials[command.credentialId]!
    credential.revokedAt = scenarioTime(state)
    credential.revision++
    eventKind = 'credential_revoked'
  } else if (command.kind === 'CREATE_REVISION') {
    const doc = state.entities.documents[command.documentId]!
    const previous = state.entities.versions[command.previousVersionId]!
    const ordinal = doc.versionIds.length
    const id = nextId(state, 'version')
    state.entities.versions[id] = { id, documentId: doc.id, versionLabel: '1.' + ordinal, templateId: 'template-spec-revised',
      previousVersionId: previous.id, expectedDigestRef: 'digest-spec-revised-' + ordinal, reviewStatus: 'draft', revision: 0 }
    doc.candidateVersionId = id
    doc.versionIds.push(id)
    doc.revision++
    eventKind = 'revision_created'
  } else if (command.kind === 'SUBMIT_SPECIFICATION') {
    const version = state.entities.versions[command.versionId]!
    version.reviewStatus = 'awaiting_prime'
    version.revision++
    state.entities.documents[version.documentId]!.revision++
    eventKind = 'specification_submitted'
  } else if (command.kind === 'APPROVE_SPECIFICATION' || command.kind === 'REQUEST_REVISION' || command.kind === 'REJECT_SPECIFICATION') {
    const version = state.entities.versions[command.versionId]!
    const doc = state.entities.documents[version.documentId]!
    const stage = version.reviewStatus === 'awaiting_prime' ? 'prime' : 'authority'
    const decision = command.kind === 'APPROVE_SPECIFICATION' ? 'approved' : command.kind === 'REQUEST_REVISION' ? 'revision_requested' : 'rejected'
    const id = nextId(state, 'approval')
    state.entities.approvals[id] = { id, versionId: version.id, organizationId: context.organizationId, actorId: context.actorId,
      stage, decision, reason: 'reason' in command ? command.reason : null, signatureBundleId: tx.signatureBundleId, transactionId: tx.id }
    version.reviewStatus = decision === 'approved' ? stage === 'prime' ? 'awaiting_authority' : 'approved' : decision
    version.revision++
    doc.revision++
    if (version.reviewStatus === 'approved') {
      doc.effectiveVersionId = version.id
      const work = state.entities.workOrders['work-order-017']!
      work.approvedVersionId = version.id
      work.status = 'ready'
      work.revision++
    }
    eventKind = decision === 'approved' ? stage + '_approved' : decision === 'rejected' ? 'specification_rejected' : 'revision_requested'
  } else {
    throw new Error('Yerel komut ağ işlemi olamaz.')
  }
  return [appendEvent(state, context.actorId, eventKind, targetId(command), null, tx.id)]
}
export function advanceTransaction(state: Snapshot, catalog: Catalog, runId: string, transactionId: string, expectedPhase: Phase): Snapshot {
  const current = state.transactions[transactionId]
  if (runId !== state.session.runId || !current || !isPending(current) || current.resumeRequired || current.phase !== expectedPhase) return state
  const snapshot = structuredClone(state)
  const tx = snapshot.transactions[transactionId]!
  const permission = evaluatePermission(snapshot, catalog, tx.actorContext.actorId, requiredPermission(tx.command, snapshot), tx.actorContext.credentialId)
  let error: DomainErrorCode | null = permission.ok ? null : permission.code
  if (!error && Object.entries(tx.expectedRevisions).some(([key, value]) => currentRevision(snapshot, key) !== value)) error = 'STATE_CONFLICT'
  if (!error) error = checkCommand(snapshot, tx.command, tx.actorContext)
  if (!error && 'signatureFixture' in tx.command && !tx.signatureBundleId) error = 'SIGNATURE_INVALID'
  if (!error && tx.signatureBundleId) {
    const signature = snapshot.entities.signatures[tx.signatureBundleId]
    if (!signature || signature.payloadRef !== tx.idempotencyKey || signature.actorId !== tx.actorContext.actorId ||
      signature.credentialId !== tx.actorContext.credentialId || signature.versionId !== signatureVersionId(snapshot, tx.command) ||
      signature.commandKind !== tx.command.kind || signature.ecdsaStatus !== 'valid' || signature.mlDsaStatus !== 'valid') error = 'SIGNATURE_INVALID'
  }
  if (error) {
    tx.phase = 'rejected'
    tx.failureCode = error
    appendEvent(snapshot, tx.actorContext.actorId, 'transaction_rejected', targetId(tx.command), error, tx.id)
    return snapshot
  }
  if (requiredNodes(tx.command).some(node => !snapshot.networkAvailability[node])) {
    tx.checkpoint = tx.phase === 'waiting_network' ? tx.checkpoint : tx.phase as Transaction['checkpoint']
    tx.phase = 'waiting_network'
    tx.resumeRequired = true
    tx.failureCode = 'NETWORK_UNAVAILABLE'
    return snapshot
  }
  if (tx.phase !== 'committing') {
    const phases = ['queued', 'validating', 'endorsed', 'ordered', 'committing'] as const
    const next = phases[phases.indexOf(tx.phase as typeof phases[number]) + 1]
    if (!next) return state
    tx.phase = next
    tx.checkpoint = next
    return snapshot
  }
  if (snapshot.appliedOperationKeys[tx.idempotencyKey]) return state
  const eventIds = commitBusiness(snapshot, tx)
  const blockId = nextId(snapshot, 'block')
  snapshot.blocks[blockId] = { id: blockId, height: snapshot.blockIds.length + 1,
    previousBlockId: snapshot.blockIds.at(-1) ?? null, transactionIds: [tx.id], committedEventIds: eventIds,
    committedAt: scenarioTime(snapshot), mockDigestRef: 'record:' + blockId, proofBatchId: proofBatchId(blockId) }
  snapshot.blockIds.push(blockId)
  for (const eventId of eventIds) {
    const event = snapshot.auditEvents[eventId]!
    event.ledgerStatus = 'anchored'
    event.blockId = blockId
  }
  tx.phase = 'committed'
  tx.blockId = blockId
  anchorProof(snapshot, blockId)
  tx.failureCode = null
  snapshot.appliedOperationKeys[tx.idempotencyKey] = tx.id
  return snapshot
}
export function resumeTransaction(state: Snapshot, id: string): Snapshot {
  const current = state.transactions[id]
  if (!current || !isPending(current) || !current.resumeRequired) return state
  const next = structuredClone(state)
  const tx = next.transactions[id]!
  tx.resumeRequired = false
  tx.phase = 'validating'
  tx.checkpoint = 'validating'
  tx.failureCode = null
  return next
}
export function suspendPending(state: Snapshot): Snapshot {
  const next = structuredClone(state)
  for (const tx of Object.values(next.transactions)) if (isPending(tx)) tx.resumeRequired = true
  return next
}
