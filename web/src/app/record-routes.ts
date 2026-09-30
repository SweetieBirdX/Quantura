import type { Snapshot } from '@/domain/schemas'
import { routes } from './routes'
import { catalog } from '@/data/catalog'
import { documentMetadata } from '@/domain/evidence'

export function recordRoute(state: Snapshot, targetId: string) {
  const refs = state.entities
  const doc = refs.documents[targetId]
  if (doc) return { href: routes.document(doc.id), label: documentMetadata(state, catalog, doc.id)?.title ?? 'Belge' }
  if (refs.contracts[targetId]) return { href: routes.contract(targetId), label: 'Sözleşme koşulları' }
  const quality = refs.qualityReports[targetId]
  const version = refs.versions[quality?.documentVersionId ?? targetId]
  if (version) return { href: routes.document(version.documentId, version.id), label: (documentMetadata(state, catalog, version.documentId)?.title ?? 'Belge') + ' · v' + version.versionLabel }
  const delivery = refs.deliveries[targetId]
  if (delivery) return { href: routes.lot(delivery.lotId) + '?delivery=' + encodeURIComponent(delivery.id), label: 'Teslim ve karar kaydı' }
  if (refs.paymentRequests[targetId]) return { href: routes.contract(refs.paymentRequests[targetId]!.contractId), label: 'Sözleşme sonucu ve tetikleme kaydı' }
  if (refs.lots[targetId] || refs.workOrders[targetId]) return { href: routes.lot('lot-017'), label: 'Parti ve iş emri' }
  if (refs.credentials[targetId]) return { href: routes.identity + '?credential=' + encodeURIComponent(targetId), label: 'İlgili yetki kaydı' }
  return { href: routes.identity, label: 'Yetki kaydı' }
}
