import { selectSupply, contractConditions } from '@/domain/supply-selectors'
import { Link } from 'react-router'
import { ArrowRight, Package, ScrollText } from 'lucide-react'
import { PageHeading } from '@/components/shared/page-heading'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/status-badge'
import { PendingWork } from '@/components/shared/pending-work'
import { DocumentList } from '@/components/shared/document-list'
import { ScenarioSelector } from '@/components/shared/scenario-selector'
import { useDemoSelector, useDomainSelector } from '@/app/use-demo'
import { reviewLabels } from '@/domain/labels'
import { routes } from '@/app/routes'

export function WorkflowPage() {
  const state = useDomainSelector(value => value)
  const spec = state.entities.versions[state.entities.documents['doc-specification']!.candidateVersionId]!
  const supply = selectSupply(state)
  const conditions = contractConditions(state)
  const scenario = useDemoSelector(state => state.selectedScenario)
  return <><PageHeading eyebrow="QUANTURA SIGN" title="Belge ve iş akışı" description="Şartnameyi, üretim partisini ve sözleşme koşullarını birlikte takip edin." /><ScenarioSelector /><PendingWork />
    {scenario === 'documents' ? <><DocumentList /><Card className="panel info-panel workflow-note"><h2>Onay sırası</h2><p>Belge kontrolü ve imzaların ardından önce Atlas Savunma, sonra Proje Otoritesi değerlendirme yapar. Güncel durum: {reviewLabels[spec.reviewStatus]}.</p></Card></> : <Card className="panel summary-panel"><span className="summary-icon">{scenario === 'supply' ? <Package size={34} /> : <ScrollText size={34} />}</span><div><span className="section-label">PROJE K-17</span><h2>{scenario === 'supply' ? 'PARTİ-017 · 10 sensör modülü' : 'Tedarik sözleşmesi koşulları'}</h2><p>{scenario === 'supply' ? 'Üretim, kalite kontrolü, sevkiyat ve teslim kabulü.' : '10 adet teslim, başarılı kalite kontrolü ve imzalı kabule bağlı sözleşme sonucu.'}</p><StatusBadge status={supply.payment ? 'active' : 'waiting'} label={scenario === 'supply' ? supply.status : supply.payment ? 'Sözleşme koşulları sağlandı' : conditions.filter(item => item.complete).length + ' / 3 koşul sağlandı'} /><Link className="text-link" to={scenario === 'supply' ? routes.lot('lot-017') : routes.contract()}>Ayrıntıları incele <ArrowRight size={16} /></Link></div></Card>}
  </>
}
