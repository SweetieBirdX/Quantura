import type { Catalog, DocumentRecord } from './catalog-schema'
import type { Snapshot } from './schemas'

const base = { projectId: 'project-k17', lotId: 'lot-017', quantity: 10, recipientOrgId: 'org-prime', versionBinding: 'approved', integrity: 'valid' } as const
export const evidenceTemplates = {
  'quality-passed': { ...base, kind: 'quality', title: 'Kalite Kontrol Raporu', result: 'passed' },
  'quality-failed': { ...base, kind: 'quality', title: 'Uygun Olmayan Kalite Raporu', result: 'failed' },
  'quality-tampered': { ...base, kind: 'quality', title: 'İçeriği Değişmiş Kalite Raporu', result: 'passed', integrity: 'invalid' },
  'quality-wrong-lot': { ...base, kind: 'quality', title: 'Başka Partinin Kalite Raporu', result: 'passed', lotId: 'lot-other' },
  'quality-wrong-version': { ...base, kind: 'quality', title: 'Başka Sürümün Kalite Raporu', result: 'passed', versionBinding: 'other' },
  'delivery-original': { ...base, kind: 'delivery', title: 'Teslim Belgesi', result: 'passed' },
  'delivery-corrected': { ...base, kind: 'delivery', title: 'Düzeltilmiş Teslim Belgesi', result: 'passed' },
  'delivery-wrong-recipient': { ...base, kind: 'delivery', title: 'Farklı Alıcılı Teslim Belgesi', result: 'passed', recipientOrgId: 'org-authority' },
  'delivery-wrong-quantity': { ...base, kind: 'delivery', title: 'Eksik Miktarlı Teslim Belgesi', result: 'passed', quantity: 9 },
  'delivery-wrong-project': { ...base, kind: 'delivery', title: 'Başka Projenin Teslim Belgesi', result: 'passed', projectId: 'project-other' },
} as const
export type EvidenceTemplateId = keyof typeof evidenceTemplates
export function evidenceTemplate(id: string) { return Object.hasOwn(evidenceTemplates, id) ? evidenceTemplates[id as EvidenceTemplateId] : undefined }
export function evidenceVersionId(key: string) { return 'version-evidence-' + key }
export function evidenceDocumentId(versionId: string) { return 'doc-' + versionId }
export function documentMetadata(state: Snapshot, catalog: Catalog, id: string): DocumentRecord | undefined {
  const known = catalog.documents.find(doc => doc.id === id)
  if (known) return known
  const record = state.entities.documents[id]
  const version = record && state.entities.versions[record.candidateVersionId]
  const template = version && evidenceTemplate(version.templateId)
  if (!record || !version || !template || id !== evidenceDocumentId(version.id)) return undefined
  const records = template.kind === 'quality' ? Object.values(state.entities.qualityReports) : Object.values(state.entities.deliveries)
  const ordinal = records.findIndex(item => item.documentVersionId === version.id) + 1
  return { id, code: (template.kind === 'quality' ? 'K17-KR-017-' : 'K17-TB-017-') + ordinal,
    title: template.title, category: template.kind === 'quality' ? 'Kalite raporu' : 'Teslim belgesi',
    version: version.versionLabel, status: 'active', ownerId: 'org-subcontractor' }
}
