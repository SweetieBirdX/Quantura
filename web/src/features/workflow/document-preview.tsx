import { useDomainSelector } from '@/app/use-demo'
import { FileText } from 'lucide-react'
import type { DocumentRecord } from '@/domain/catalog-schema'
import type { DocumentVersion } from '@/domain/document-selectors'
import type { Variant } from '@/domain/schemas'
import { getOrganization } from '@/data/catalog'
import { documentContent } from '@/data/document-content'
import { Card } from '@/components/ui/card'

export function DocumentPreview({ doc, version, variant }: { doc: DocumentRecord; version: DocumentVersion; variant: Variant }) {
  const state = useDomainSelector(value => value)
  const content = documentContent(version, variant, state)
  if (!content) return <Card className="panel empty-state"><h2>Ön izleme bulunamadı</h2><p>Bu sürüme ait içerik şablonu açılamadı.</p></Card>
  return <Card className="paper-panel"><article className="document-paper">
    <div className="paper-topline"><span>QUANTURA / PROJE K-17</span><FileText size={24} /></div>
    <div className="paper-kicker">{doc.category.toLocaleUpperCase('tr-TR')}</div><h2>{doc.title}</h2><p className="paper-subtitle">Sensör Modülü Tedariki</p>
    <dl className="paper-meta"><div><dt>Belge numarası</dt><dd>{doc.code}</dd></div><div><dt>Sürüm</dt><dd>{version.versionLabel}</dd></div><div><dt>Hazırlayan kurum</dt><dd>{getOrganization(doc.ownerId)?.name}</dd></div></dl>
    {variant === 'tampered' && <p className="variant-note">İncelenen örnekte üretim miktarı değiştirilmiştir.</p>}
    {content.sections.map(section => <section key={section.heading}><h3>{section.heading}</h3><p>{section.body}</p></section>)}
    <table className="specification-table"><caption>Temel teslim ölçütleri</caption><tbody><tr><th scope="row">Ürün</th><td>Sensör modülü</td></tr><tr><th scope="row">Miktar</th><td>{content.quantity} adet</td></tr><tr><th scope="row">Kabul koşulu</th><td>Kalite uygunluğu ve teslim kabulü</td></tr></tbody></table>
    <div className="paper-footer"><span>{doc.code} · v{version.versionLabel}</span><span>1 / 1</span></div>
  </article></Card>
}
