import { Link, useSearchParams } from 'react-router'
import { Network, ShieldCheck } from 'lucide-react'
import { PageHeading } from '@/components/shared/page-heading'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/status-badge'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { Button } from '@/components/ui/button'
import type { NodeId } from '@/domain/schemas'
import { catalog, getActor } from '@/data/catalog'
import { routes } from '@/app/routes'
import { recordRoute } from '@/app/record-routes'
import { commandLabels, eventLabels, phaseLabels } from '@/domain/labels'
import { errorMessages } from '@/domain/errors'
import { targetId, isPending } from '@/domain/engine'
import { visibleTransactions, transactionEvents } from '@/domain/audit-selectors'
import { networkProgress } from '@/domain/network-selectors'
import { NetworkDiagram } from './network-diagram'

const explanations = ['İşlem alındı; iş sonucu henüz değişmedi.', 'Yetki, sürüm, imza ve süreç koşulları kontrol ediliyor.', 'Gerekli kurum düğümlerinin işlem kontrolleri tamamlandı.', 'İşlem sıralama hizmetinden geçti.', 'Son kontroller yapılıyor; iş sonucu henüz kesinleşmedi.', 'İş sonucu, olaylar ve blok birlikte kaydedildi.']
export function NetworkPage() {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const { setNetwork, resume } = useDemoActions()
  const [params, setParams] = useSearchParams()
  const nodes: { id: NodeId; name: string }[] = [...catalog.organizations.map(org => ({ id: org.id, name: org.name })), { id: 'orderer', name: 'Sıralama hizmeti' }]
  const transactions = visibleTransactions(state, catalog, actorId).reverse()
  const requested = params.get('transaction')
  const tx = requested ? transactions.find(item => item.id === requested) : transactions.find(isPending) ?? transactions[0]
  const progress = tx && networkProgress(state, tx)
  const online = Object.values(state.networkAvailability).every(Boolean)
  const events = tx ? transactionEvents(state, tx) : []
  const target = tx && recordRoute(state, targetId(tx.command))
  return <><PageHeading eyebrow="QUANTURA / ORTAK KAYIT" title="Ağ görünümü" description="İşlemi kurum kontrolünden kesinleşmiş kayda kadar takip edin." action={<StatusBadge status={online ? 'active' : 'waiting'} label={online ? 'Tüm bağlantılar açık' : 'Bağlantı kesintisi'} />} />
    <Card className="panel network-selection"><label>İzlenen işlem<select value={tx?.id ?? ''} onChange={e => setParams({ transaction: e.target.value })}><option value="" disabled>{requested && !tx ? 'İşlem bulunamadı veya kapsam dışında' : 'Henüz ağ işlemi yok'}</option>{transactions.map(item => <option key={item.id} value={item.id}>{commandLabels[item.command.kind]} · {getActor(item.actorContext.actorId).name} · {phaseLabels[item.phase]} · {item.id}</option>)}</select></label>{requested && <Link className="text-link" to={routes.network}>Güncel işlemi izle →</Link>}</Card>
    {requested && !tx && <p role="status" className="inline-note">Bu işlem bulunamadı veya bu profilin kapsamı dışında. Başka bir işlem seçebilirsiniz.</p>}
    <div className="network-layout"><Card className="panel network-panel"><div className="panel-heading"><div><h2>Kurumlar arası kayıt ağı</h2><p>Proje K-17 · Hyperledger Fabric</p></div><span className="subtle-tag">İŞLEM YOLU</span></div><NetworkDiagram state={state} tx={tx} /><div className="network-legend"><span><i />Kurum düğümü</span><span><b />Gerekli işlem yolu</span><span>{tx?.blockId ? 'Blok #' + state.blocks[tx.blockId]?.height : 'Henüz blok oluşmadı'}</span></div><p className="network-policy">Kurum kademeleri iş sorumluluğunu gösterir. Sıralama hizmeti ayrı bir ağ bileşenidir.</p></Card>
    <Card className="panel network-current">{tx && progress ? <><span className="section-label">SEÇİLİ İŞLEM</span><h2>{commandLabels[tx.command.kind]}</h2><p>{getActor(tx.actorContext.actorId).name} · {catalog.organizations.find(org => org.id === tx.actorContext.organizationId)?.name}</p><StatusBadge status={tx.phase === 'committed' ? 'active' : 'waiting'} label={tx.resumeRequired && tx.phase !== 'waiting_network' ? 'Devam onayı bekliyor' : phaseLabels[tx.phase]} />
      <code className="record-id">{tx.id}</code>
      <ol className="network-progress">{progress.steps.map((step, index) => <li key={step.phase} className={'is-' + step.status}><span>{index + 1}</span><div><strong>{phaseLabels[step.phase]}</strong>{step.status === 'current' && <p>{progress.paused ? 'İlerleme durdu; kesinleşmiş yeni sonuç yok.' : explanations[index]}</p>}</div></li>)}</ol>
      <p className="network-policy">Gerekli katılım: {progress.required.map(id => nodes.find(node => node.id === id)!.name).join(' + ')}. Gerekli bağlantıların tamamı açık olmalıdır.</p>
      {tx.failureCode && (tx.failureCode !== 'NETWORK_UNAVAILABLE' || progress.blocked.length > 0) && <p className="transaction-reason">{errorMessages[tx.failureCode]}</p>}
      {tx.phase === 'waiting_network' && <p>{progress.blocked.length ? 'Kapalı bağlantı: ' + progress.blocked.map(id => nodes.find(node => node.id === id)!.name).join(', ') : 'Bağlantılar geri geldi. İşlem açık devam onayınızı bekliyor.'}</p>}
      {tx.resumeRequired && <Button disabled={!ready} onClick={() => resume(tx.id)}>İşleme devam et</Button>}
      {tx.phase === 'committed' && <p className="proof-result">Blok #{state.blocks[tx.blockId!]!.height} · {events.length} olay kesinleşti.</p>}
      {target && <Link className="text-link" to={target.href}>{target.label} →</Link>}
      <div className="audit-links">{events.map(event => <Link className="text-link" key={event.id} to={routes.auditEvent(event.id)}>{eventLabels[event.kind] ?? event.kind} · Denetim →</Link>)}</div>
      {tx.blockId && <Link className="text-link" to={routes.auditBatch(state.blocks[tx.blockId]!.proofBatchId)}>Kayıt grubu ve Merkle kanıtı →</Link>}
    </> : <><Network size={25} /><h2>İlk ağ işlemi bekleniyor.</h2><p>Belgeyi imzalayıp gönderdiğinizde kurum kontrolleri ve kayıt aşamaları burada görünür.</p><Link className="text-link" to={routes.workflow}>Proje belgelerine git →</Link></>}</Card></div>
    <Card className="panel network-controls"><div className="panel-heading"><div><h2>Ağ bağlantıları</h2><p>Bağlantı kesildiğinde ilgili işlem bekler. Açtıktan sonra aynı işlem üzerinde devam edin.</p></div></div><div className="node-controls">{nodes.map(node => <div key={node.id}><span>{node.name}</span><Button variant="outline" role="switch" aria-checked={state.networkAvailability[node.id]} aria-label={node.name + ' bağlantısı'} disabled={!ready} onClick={() => setNetwork(node.id, !state.networkAvailability[node.id])}>{state.networkAvailability[node.id] ? 'Açık' : 'Kapalı'}</Button></div>)}</div></Card>
    <div className="two-columns network-notes"><Card className="panel info-panel"><h2><ShieldCheck size={19} />İş onayı ve düğüm kontrolü</h2><p>Kurum çalışanı belgeyi veya teslimi değerlendirir. Ağ düğümleri bu kararın yetki, imza ve kayıt koşullarını kontrol eder; çalışan adına yeni bir iş kararı vermez.</p></Card><Card className="panel info-panel"><h2><Network size={19} />Kesinleşme</h2><p>Sıralanmış bir işlem henüz iş sonucunu değiştirmez. Belge, parti, denetim olayı ve kanıt grubu yalnız kayıt tamamlandığında birlikte güncellenir.</p></Card></div>
  </>
}
