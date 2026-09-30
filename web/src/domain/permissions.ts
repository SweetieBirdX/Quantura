import type { Catalog, ActorId } from './catalog-schema'
import type { ActorContext, Command, Permission, Snapshot } from './schemas'
import type { DomainErrorCode } from './errors'

export function scenarioTime(state: Snapshot) {
  return new Date(new Date(state.session.scenarioStartAt).getTime() + state.session.logicalTick * 1000).toISOString()
}
export function requiredPermission(command: Command, state: Snapshot): Permission {
  switch (command.kind) {
    case 'VERIFY_ACCESS': return 'read_document'
    case 'VERIFY_INTEGRITY': return 'verify_integrity'
    case 'SUBMIT_SPECIFICATION': return 'submit_specification'
    case 'APPROVE_SPECIFICATION': return command.approvalStage === 'prime' ? 'review_prime' : 'review_authority'
    case 'REQUEST_REVISION':
    case 'REJECT_SPECIFICATION': return state.entities.versions[command.versionId]?.reviewStatus === 'awaiting_prime' ? 'review_prime' : 'review_authority'
    case 'CREATE_REVISION': return 'create_revision'
    case 'REVOKE_CREDENTIAL': return 'manage_credentials'
    case 'COMPLETE_PRODUCTION':
    case 'ATTACH_QUALITY_REPORT':
    case 'SHIP_DELIVERY':
    case 'PREPARE_CORRECTED_DELIVERY': return 'produce'
    case 'RECEIVE_DELIVERY':
    case 'ACCEPT_DELIVERY':
    case 'REJECT_DELIVERY': return 'deliver'
  }
}
export function evaluatePermission(state: Snapshot, catalog: Catalog, actorId: ActorId, permission: Permission, credentialId?: string):
  { ok: true; context: ActorContext } | { ok: false; code: DomainErrorCode } {
  const actor = catalog.actors.find(item => item.id === actorId)
  if (!actor) return { ok: false, code: 'ACTOR_UNKNOWN' }
  const credential = credentialId ? state.entities.credentials[credentialId] : Object.values(state.entities.credentials).find(item => item.actorId === actorId)
  if (!credential || credential.actorId !== actorId || !actor.organizationId) return { ok: false, code: 'CREDENTIAL_MISSING' }
  if (credential.issuerOrgId !== 'org-authority' || !catalog.organizations.some(org => org.id === credential.issuerOrgId)) return { ok: false, code: 'ISSUER_UNKNOWN' }
  if (credential.projectId !== catalog.project.id || !catalog.organizations.some(org => org.id === actor.organizationId)) return { ok: false, code: 'PROJECT_MISMATCH' }
  if (credential.revokedAt) return { ok: false, code: 'CREDENTIAL_REVOKED' }
  const now = scenarioTime(state)
  if (now < credential.validFrom || now > credential.validUntil) return { ok: false, code: 'CREDENTIAL_EXPIRED' }
  const orgForPermission: Partial<Record<Permission, string>> = {
    submit_specification: 'org-subcontractor', create_revision: 'org-subcontractor', produce: 'org-subcontractor',
    review_prime: 'org-prime', deliver: 'org-prime', review_authority: 'org-authority', manage_credentials: 'org-authority',
  }
  if (!credential.permissions.includes(permission) || (orgForPermission[permission] && actor.organizationId !== orgForPermission[permission])) return { ok: false, code: 'PERMISSION_DENIED' }
  return { ok: true, context: { actorId, organizationId: actor.organizationId, credentialId: credential.id, projectId: credential.projectId } }
}
export function hasAccess(state: Snapshot, context: ActorContext, versionId: string) {
  const credential = state.entities.credentials[context.credentialId]
  return !!credential && Object.values(state.entities.accessChecks).some(check =>
    check.actorId === context.actorId && check.credentialId === credential.id && check.credentialRevision === credential.revision &&
    check.projectId === context.projectId && check.versionId === versionId && check.purpose === 'read_document')
}
