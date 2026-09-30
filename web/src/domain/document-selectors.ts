import { documentMetadata } from './evidence'
import type { ActorId, Catalog } from './catalog-schema'
import type { Permission, Snapshot, Variant } from './schemas'
import { evaluatePermission, hasAccess, scenarioTime } from './permissions'
import { isPending } from './engine'

export type DocumentVersion = Snapshot['entities']['versions'][string]
export function resolveDocument(state: Snapshot, documentId: string, requestedVersion: string | null = null) {
  const document = state.entities.documents[documentId]
  const version = document && state.entities.versions[requestedVersion ?? document.candidateVersionId]
  return document && version && version.documentId === document.id && document.versionIds.includes(version.id) ? { document, version } : null
}
export function selectDocumentAccess(state: Snapshot, catalog: Catalog, actorId: ActorId, versionId: string) {
  const permission = evaluatePermission(state, catalog, actorId, 'read_document')
  const version = state.entities.versions[versionId]
  return { permission, granted: !!version && permission.ok && hasAccess(state, permission.context, versionId) }
}
export function selectVerification(state: Snapshot, actorId: ActorId, versionId: string, variant: Variant) {
  const latest = Object.values(state.entities.verifications).reverse().find(check => check.actorId === actorId && check.versionId === versionId &&
    check.credentialRevision === state.entities.credentials[check.credentialId]?.revision)
  return latest?.contentVariant === variant ? latest : undefined
}
export function selectAccessProof(state: Snapshot, catalog: Catalog, actorId: ActorId, versionId: string) {
  if (!selectDocumentAccess(state, catalog, actorId, versionId).granted) return null
  const version = state.entities.versions[versionId]!
  const doc = documentMetadata(state, catalog, version.documentId)
  if (!doc) return null
  // Only the disclosed claim results cross this view-model boundary.
  return { project: catalog.project.code, document: doc.code, version: version.versionLabel,
    purpose: 'Belgeyi görüntüleme', current: true, authorized: true }
}
export function credentialChecks(state: Snapshot, catalog: Catalog, actorId: ActorId) {
  const actor = catalog.actors.find(item => item.id === actorId)
  const credential = Object.values(state.entities.credentials).find(item => item.actorId === actorId)
  const now = scenarioTime(state)
  return [
    { label: 'Tanınan yetki sağlayıcısı', passed: credential?.issuerOrgId === 'org-authority' },
    { label: 'Kurum ve proje eşleşmesi', passed: !!actor?.organizationId && credential?.projectId === catalog.project.id },
    { label: 'Belge görüntüleme izni', passed: credential?.permissions.includes('read_document') === true },
    { label: 'Geçerlilik süresi', passed: !!credential && credential.validFrom <= now && now <= credential.validUntil },
    { label: 'İptal edilmemiş yetki', passed: !!credential && credential.revokedAt === null },
  ]
}
export type DocumentAction = { kind: 'submit' | 'prime' | 'authority'; label: string; organization: string; permission: Permission }
export function nextDocumentAction(version: DocumentVersion): DocumentAction | null {
  if (version.documentId !== 'doc-specification') return null
  if (version.reviewStatus === 'draft') return { kind: 'submit', label: 'İmzala ve onaya gönder', organization: 'Vektor Sistemler', permission: 'submit_specification' }
  if (version.reviewStatus === 'awaiting_prime') return { kind: 'prime', label: 'İmzala ve onayla', organization: 'Atlas Savunma', permission: 'review_prime' }
  if (version.reviewStatus === 'awaiting_authority') return { kind: 'authority', label: 'İmzala ve son onayı ver', organization: 'Proje Otoritesi', permission: 'review_authority' }
  return null
}
export function pendingForVersion(state: Snapshot, versionId: string) {
  const documentId = state.entities.versions[versionId]?.documentId
  return Object.values(state.transactions).find(tx => isPending(tx) && tx.resourceKeys.includes('document/' + documentId))
}
export function selectPendingWork(state: Snapshot, catalog: Catalog, actorId: ActorId) {
  const context = resolveDocument(state, 'doc-specification')
  if (!context) return null
  const action = nextDocumentAction(context.version) ?? (['revision_requested', 'rejected'].includes(context.version.reviewStatus) && state.entities.workOrders['work-order-017']?.status === 'awaiting_approval'
    ? { kind: 'revise', label: 'Yeni sürüm hazırla', organization: 'Vektor Sistemler', permission: 'create_revision' } as const : null)
  if (!action || !evaluatePermission(state, catalog, actorId, action.permission).ok) return null
  return { version: context.version, action, pending: pendingForVersion(state, context.version.id) }
}
