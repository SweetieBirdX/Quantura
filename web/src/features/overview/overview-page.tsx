import { selectSupply } from '@/domain/supply-selectors'
import { Link } from 'react-router'
import { ArrowRight, Building2, CheckCheck, FileText, Package, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { PageHeading } from '@/components/shared/page-heading'
import { StatusBadge } from '@/components/shared/status-badge'
import { ScenarioSelector } from '@/components/shared/scenario-selector'
import { PendingWork } from '@/components/shared/pending-work'
import { DocumentList } from '@/components/shared/document-list'
import { useDemoSelector, useDomainSelector } from '@/app/use-demo'
import { catalog, projectStages, scenarios } from '@/data/catalog'
import { reviewLabels } from '@/domain/labels'
import { routes } from '@/app/routes'

export function OverviewPage() {
  const state = useDomainSelector(value => value)
  const spec = state.entities.versions[state.entities.documents['doc-specification']!.candidateVersionId]!
  const supply = selectSupply(state)
  const stageIndex = supply.payment ? 4 : supply.quality?.result === 'passed' ? 3 : spec.reviewStatus === 'approved' ? 2 : spec.reviewStatus === 'awaiting_prime' || spec.reviewStatus === 'awaiting_authority' ? 1 : 0
  const stageDetails = [stageIndex > 0 ? 'Doğrulandı ve gönderildi' : reviewLabels[spec.reviewStatus], reviewLabels[spec.reviewStatus], supply.lot ? supply.quality?.result === 'passed' ? 'Üretim ve kalite tamamlandı' : 'Üretildi · Kalite bekleniyor' : supply.work.status === 'ready' ? 'İş emri üretime hazır' : 'Teknik onay bekleniyor', supply.delivery ? supply.payment ? 'Teslim kabul edildi' : supply.status : 'Sevkiyat bekleniyor', supply.payment ? 'Koşullar sağlandı · Tetikleme kaydı oluştu' : 'Teslim kabulü bekleniyor']
  const selected = useDemoSelector(state => state.selectedScenario)
  const scenario = scenarios.find(item => item.id === selected) ?? scenarios[0]!
  const focus = selected === 'documents' && spec.reviewStatus === 'approved' ? { title: 'Teknik onaylar tamamlandı.', text: 'Onaylı şartname yürürlükte. Üretim ve teslim kayıtları bu sürüme bağlı.', href: routes.lot('lot-017'), action: 'İş emrini incele' } : selected === 'documents' ? { title: 'Her şey doğrulanmış bir belgeyle başlar.', text: 'Hazır teknik şartnameyi inceleyerek kimlik, belge ve kurum onayı adımlarını takip edin.', href: routes.document('doc-specification'), action: 'Şartnameyi incele' }
    : selected === 'supply' ? { title: 'Üretimden teslim kabulüne, tek iz.', text: '10 sensör modülünün üretim, kalite ve teslim adımları teknik şartname onayına bağlıdır.', href: routes.lot('lot-017'), action: 'Parti planını incele' }
    : { title: 'Her koşulun arkasında bir kayıt.', text: 'Teknik onay, kalite ve teslim kabulü birlikte sözleşme koşullarını oluşturur.', href: routes.contract(), action: 'Sözleşmeyi incele' }
  return <>
    <PageHeading eyebrow="PROJE K-17 / ÇALIŞMA ALANI" title="Proje genel bakışı" description="Belgeden teslimata, bütün süreç tek bir yerde." action={<StatusBadge status={spec.reviewStatus === 'approved' ? 'active' : 'waiting'} label={supply.work.status === 'awaiting_approval' ? reviewLabels[spec.reviewStatus] : supply.status} />} />
    <ScenarioSelector />
    <div className="metrics-grid">{[
      { label: 'Projeye bağlı kurum', value: catalog.organizations.length, suffix: 'kurum', icon: Building2 },
      { label: 'Hazır proje belgesi', value: Object.keys(state.entities.documents).length, suffix: 'belge', icon: FileText },
      { label: 'Onaylanan şartname', value: state.entities.documents['doc-specification']!.effectiveVersionId ? 1 : 0, suffix: 'belge', icon: CheckCheck },
      { label: 'Üretim hedefi', value: catalog.project.quantity, suffix: 'modül', icon: Package },
    ].map(({ label, value, suffix, icon: Icon }) => <div className="metric" key={label}><div className="metric-label">{label}<Icon size={18} /></div><div className="metric-value">{value.toString().padStart(2, '0')}<span>{suffix}</span></div></div>)}</div>
    <PendingWork />
    <div className="overview-grid"><Card className="panel journey-panel"><div className="panel-heading"><div><h2>Belgeden kabule</h2><p>Birbirine bağlı beş adım, uçtan uca izlenebilirlik.</p></div><span className="subtle-tag">PROJE AKIŞI</span></div>
      <ol className="stage-track">{projectStages.map((stage, index) => <li key={stage.id} className={index === stageIndex ? 'current' : ''}><span className="stage-number">{stage.number}</span><strong>{stage.label}</strong><small>{stageDetails[index]}</small></li>)}</ol>
      <div className="next-step"><div className="next-step-label"><span className="dot" />{scenario.label.toLocaleUpperCase('tr-TR')}</div><h3>{focus.title}</h3><p>{focus.text}</p><Button className="mint-button" nativeButton={false} render={<Link to={focus.href} />}>{focus.action}<ArrowRight /></Button><ShieldCheck className="next-step-mark" size={104} strokeWidth={1} aria-hidden="true" /></div>
    </Card>
    <Card className="panel project-panel"><div className="panel-heading"><h2>Proje dosyası</h2><span className="subtle-tag">K-17</span></div><div className="project-product"><span className="product-icon"><BoxesGraphic /></span><div><h3>Sensör Modülü Tedariki</h3><p>10 modül <span>·</span> PARTİ-017</p></div></div><div className="section-label">KURUM ZİNCİRİ</div><ol className="org-chain">{catalog.organizations.map(org => <li key={org.id}><span>{org.tier}</span><div><strong>{org.name}</strong><small>{org.role}</small></div></li>)}</ol><Link to={routes.network} className="text-link">Ağ yapısını görüntüle <ArrowRight size={15} /></Link></Card></div>
    <DocumentList />
  </>
}

function BoxesGraphic() { return <Package size={29} strokeWidth={1.5} aria-hidden="true" /> }
