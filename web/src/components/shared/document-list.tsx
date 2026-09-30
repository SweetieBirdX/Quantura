import { documentMetadata } from '@/domain/evidence'
import { Link } from 'react-router'
import { ArrowRight, FileText } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/status-badge'
import { catalog, getOrganization } from '@/data/catalog'
import { useDomainSelector } from '@/app/use-demo'
import { reviewLabels } from '@/domain/labels'
import { routes } from '@/app/routes'

export function DocumentList() {
  const state = useDomainSelector(value => value)
  const documents = Object.keys(state.entities.documents).flatMap(id => { const doc = documentMetadata(state, catalog, id); return doc ? [doc] : [] })
  return <Card className="panel documents-panel"><div className="panel-heading"><div><h2>Proje belgeleri</h2><p>Sürecin dayanağı olan güncel dosyalar.</p></div><span className="count-badge">{documents.length} belge</span></div>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Proje belgeleri tablosu; dar ekranda yatay kaydırılabilir"><table><thead><tr><th>Belge</th><th>Belge sahibi</th><th>Durum</th><th><span className="sr-only">İşlem</span></th></tr></thead><tbody>{documents.map(doc => {
      const record = state.entities.documents[doc.id]!
      const version = state.entities.versions[record.candidateVersionId]!
      return <tr key={doc.id}><td><div className="document-name"><span className="file-icon"><FileText size={21} /></span><div><Link to={routes.document(doc.id)}>{doc.title}</Link><small>{doc.code} <span>·</span> Sürüm {version.versionLabel}</small></div></div></td><td>{getOrganization(doc.ownerId)?.name}</td><td><StatusBadge status={version.reviewStatus === 'approved' ? 'active' : 'waiting'} label={version.id.startsWith('version-evidence-') ? 'Kayda alındı' : reviewLabels[version.reviewStatus]} /></td><td><Link className="table-action" to={routes.document(doc.id)} aria-label={doc.title + ' belgesini aç'}><ArrowRight size={18} /></Link></td></tr>
    })}</tbody></table></div>
  </Card>
}
