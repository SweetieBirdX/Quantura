import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowLeft, Check, ClipboardCheck, Package, Truck, FileCheck2 } from 'lucide-react'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import { documentMetadata, evidenceTemplate } from '@/domain/evidence'
import { selectSupply } from '@/domain/supply-selectors'
import { checkCommand } from '@/domain/engine'
import { evaluatePermission, requiredPermission } from '@/domain/permissions'
import { errorMessages } from '@/domain/errors'
import type { CommandResult } from '@/domain/errors'
import type { Command } from '@/domain/schemas'
import { phaseLabels } from '@/domain/labels'
import { routes } from '@/app/routes'
import { PageHeading } from '@/components/shared/page-heading'
import { StatusBadge } from '@/components/shared/status-badge'
import { CommandFeedback } from '@/components/shared/command-feedback'
import { TransactionList } from '@/components/shared/transaction-list'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function EvidenceLink({ versionId, label }: { versionId: string | null | undefined; label?: string }) {
  const state = useDomainSelector(value => value)
  const version = versionId ? state.entities.versions[versionId] : undefined
  const doc = version && documentMetadata(state, catalog, version.documentId)
  return version && doc ? <Link className="text-link" to={routes.document(doc.id, version.id)}>{label ?? doc.title} · v{version.versionLabel} →</Link> : <span className="helper-text">Dayanak kaydı bekleniyor</span>
}
export function SupplyPage() {
  const { lotId } = useParams()
  const [params] = useSearchParams()
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const supply = selectSupply(state)
  const { work, lot, quality, delivery, payment, status } = supply
  const selectedId = params.get('delivery')
  const selectedDelivery = selectedId ? state.entities.deliveries[selectedId] : delivery
  if (lotId !== 'lot-017' || (selectedId && (!selectedDelivery || selectedDelivery.lotId !== lotId))) return <Card className="panel empty-state"><h1>Parti veya teslim kaydı bulunamadı</h1><Link className="text-link" to={routes.lot('lot-017')}>Güncel partiye dön</Link></Card>
  const historical = !!selectedId && selectedId !== delivery?.id
  const steps = [
    { title: 'Üretim', detail: lot ? lot.producedQuantity + ' modül üretildi' : 'Onaylı şartnameye bağlı iş emri', done: !!lot, icon: Package },
    { title: 'Kalite', detail: quality ? quality.result === 'passed' ? 'Kalite raporu uygun' : 'Rapor uygun değil' : 'Hazır rapor bekliyor', done: quality?.result === 'passed', icon: ClipboardCheck },
    { title: 'Sevkiyat', detail: delivery?.status === 'prepared' ? 'Düzeltme hazır' : delivery ? 'Teslim belgesi kayıtta' : quality?.result === 'passed' ? 'Sevkiyat bekleniyor' : 'Kalite uygunluğu bekleniyor', done: !!delivery && delivery.status !== 'prepared', icon: Truck },
    { title: 'Teslim alma', detail: delivery?.receiptId ? 'Fiziksel teslim kaydedildi' : 'Atlas Savunma teslim noktası', done: !!delivery?.receiptId, icon: Package },
    { title: 'Kabul', detail: delivery?.status === 'rejected' ? 'Gerekçeli ret kayıtta' : payment ? 'İmzalı kabul kayıtta' : 'Teknik inceleme bekleniyor', done: !!payment, icon: FileCheck2 },
  ]
  return <><Link to={routes.workflow} className="back-link"><ArrowLeft size={16} />Belge ve iş akışı</Link><PageHeading eyebrow="TEDARİK ZİNCİRİ / PROJE K-17" title="PARTİ-017" description="10 sensör modülü · Onaylı şartnameden teslim kabulüne" action={<StatusBadge status={payment ? 'active' : delivery?.status === 'rejected' ? 'error' : 'waiting'} label={status} />} />
    <ol className="supply-track">{steps.map(({ title, detail, done, icon: Icon }) => <li key={title} className={done ? 'is-complete' : ''}><span>{done ? <Check size={18} /> : <Icon size={18} />}</span><strong>{title}</strong><small>{detail}</small></li>)}</ol>
    {historical && <div className="inline-note"><p>Önceki teslim denemesini inceliyorsunuz. Yeni deneme geçmişteki kararı değiştirmez. <Link className="text-link" to={routes.lot('lot-017')}>Güncel teslimi aç →</Link></p></div>}
    <div className="supply-layout"><div className="stack"><Card className="panel"><div className="panel-heading"><div><span className="section-label">ÜRETİM DAYANAĞI</span><h2>İş emri ve parti</h2></div><Package size={23} /></div><dl className="supply-facts"><div><dt>Üretici</dt><dd>Vektor Sistemler</dd></div><div><dt>Alıcı</dt><dd>Atlas Savunma</dd></div><div><dt>Hedef / üretilen</dt><dd>10 / {lot?.producedQuantity ?? 0} modül</dd></div><div><dt>İş emri</dt><dd>{work.status === 'completed' ? 'Tamamlandı' : lot ? 'Üretildi' : work.status === 'ready' ? 'Üretime hazır' : 'Teknik onay bekleniyor'}</dd></div></dl><EvidenceLink versionId={lot?.specificationVersionId ?? work.approvedVersionId} label="Dayanak şartname" /><p className="helper-text">Üretimde kullanılan sürüm partiye bağlı kalır. Sonraki belge seçimleri bu tarihî bağı değiştirmez.</p></Card>
      <Card className="panel"><div className="panel-heading"><div><h2>Kalite kayıtları</h2><p>Görsel kontrol, bağlantı bütünlüğü ve işlev testleri.</p></div><ClipboardCheck size={22} /></div>{Object.values(state.entities.qualityReports).filter(report => report.lotId === lotId).map(report => <section className="evidence-record" key={report.id}><StatusBadge status={report.result === 'passed' ? 'active' : 'error'} label={report.result === 'passed' ? 'Kalite uygun' : 'Kalite uygun değil'} /><p>{getActor(report.verifiedBy).name} · Vektor Sistemler</p><EvidenceLink versionId={report.documentVersionId} /><p className="signature-checks">Bütünlük doğrulandı · ECDSA geçerli · ML-DSA geçerli</p></section>)}{!quality && <p className="helper-text">Üretim tamamlanınca hazır kalite raporu doğrulanıp imzalanarak partiye bağlanır.</p>}</Card>
      <Card className="panel"><div className="panel-heading"><div><h2>Teslim denemeleri</h2><p>Sevkiyat, fiziksel teslim ve teknik karar ayrı kayıtlardır.</p></div><Truck size={22} /></div>{!delivery && <p className="helper-text">Uygun kalite raporu sonrasında ilk sevkiyat kaydı açılır.</p>}{lot?.deliveryIds.map((id, index) => {
        const item = state.entities.deliveries[id]!
        const receipt = item.receiptId ? state.entities.deliveryReceipts[item.receiptId] : undefined
        const decision = item.decisionId ? state.entities.deliveryDecisions[item.decisionId] : undefined
        return <section className={'evidence-record' + (selectedDelivery?.id === id ? ' selected-evidence' : '')} key={id}><div className="transaction-heading"><h3>Teslim denemesi {index + 1}</h3><StatusBadge status={item.status === 'accepted' ? 'active' : item.status === 'rejected' ? 'error' : 'waiting'} label={{ prepared: 'Hazır', shipped: 'Sevkiyatta', received: 'Teslim alındı', accepted: 'Kabul edildi', rejected: 'Reddedildi' }[item.status]} /></div><p>{item.deliveredQuantity} modül · {getOrganization(item.recipientOrgId)?.name}</p><EvidenceLink versionId={item.documentVersionId} /><dl className="detail-list"><div><dt>Fiziksel teslim</dt><dd>{receipt ? getActor(receipt.actorId).name + ' · Teslim alındı' : 'Bekleniyor'}</dd></div><div><dt>Teknik karar</dt><dd>{decision ? getActor(decision.actorId).name + (decision.decision === 'accepted' ? ' · Kabul' : ' · Ret') : 'Henüz verilmedi'}</dd></div></dl>{decision?.reason && <p className="rejection-reason">Ret gerekçesi: {decision.reason}</p>}{decision && <p className="signature-checks">Karar imzası: ECDSA geçerli · ML-DSA geçerli</p>}{item.previousDeliveryId && <Link className="text-link" to={routes.lot('lot-017') + '?delivery=' + encodeURIComponent(item.previousDeliveryId)}>Önceki ret kaydı →</Link>}</section>
      })}</Card>
    </div><aside className="stack"><SupplyAction key={actorId + ':' + supply.step + ':' + delivery?.id} historical={historical} /><Card className="panel"><h2>Sözleşmeye etkisi</h2><p className="helper-text">10 adet teslim, uygun kalite raporu ve imzalı kabul birlikte sağlanınca ödeme tetikleme kaydı otomatik oluşturulur.</p><Link className="text-link" to={routes.contract()}>Koşulları ve dayanakları aç →</Link></Card></aside></div>
    <Link className="text-link" to={routes.auditTarget(selectedId ?? 'lot-017')}>Partinin denetim izini aç →</Link>
    <TransactionList targets={[work.id, 'lot-017', ...(lot?.deliveryIds ?? [])]} />
  </>
}
function SupplyAction({ historical }: { historical: boolean }) {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const setActor = useDemoSelector(value => value.setActor)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const { submit } = useDemoActions()
  const { work, lot, quality, delivery, pending, payment, step, owner } = selectSupply(state)
  const [templateId, setTemplateId] = useState('quality-passed')
  const [reason, setReason] = useState('')
  const [result, setResult] = useState<CommandResult | null>(null)
  if (payment) return <Card className="panel approval-complete"><FileCheck2 size={26} /><h2>Teslim kabulü tamamlandı</h2><p>İş emri kapandı. Sözleşme koşulları sağlandı ve ödeme tetikleme kaydı otomatik oluşturuldu.</p><Link className="text-link" to={routes.contract()}>Sözleşme sonucunu aç →</Link></Card>
  const action: { label: string; description: string; command: Command } | null = step === 'production' ? { label: 'Üretimi tamamla', description: '10 sensör modülünün üretim kaydı, yürürlükteki şartname sürümüne bağlanacak.', command: { kind: 'COMPLETE_PRODUCTION', workOrderId: work.id, quantity: 10 } }
    : step === 'quality' && lot ? { label: 'Raporu doğrula ve imzala', description: 'Hazır raporun içerik bütünlüğü ve iki imzası kontrol edilerek kalite sonucu kayda alınacak.', command: { kind: 'ATTACH_QUALITY_REPORT', lotId: lot.id, templateId, signatureFixture: 'valid' } }
    : step === 'ship' && lot ? { label: 'İmzala ve sevkiyatı başlat', description: 'Hazır teslim belgesi; parti, miktar, alıcı ve dayanak şartnameyle eşleşecek.', command: { kind: 'SHIP_DELIVERY', lotId: lot.id, deliveryId: delivery?.id ?? null, deliveryTemplateId: delivery ? state.entities.versions[delivery.documentVersionId]!.templateId : 'delivery-original', quantity: 10, signatureFixture: 'valid' } }
    : step === 'receive' && delivery ? { label: 'Teslim alındı', description: '10 modülün Atlas Savunma teslim noktasına ulaştığını kaydedin. Bu adım teknik kabul değildir.', command: { kind: 'RECEIVE_DELIVERY', deliveryId: delivery.id } }
    : step === 'accept' && delivery ? { label: 'İmzala ve teslimi kabul et', description: 'Miktar, kalite raporu, teslim belgesi ve şartnameyi inceleyin. Kabul kesinleşince iş emri tamamlanır.', command: { kind: 'ACCEPT_DELIVERY', deliveryId: delivery.id, signatureFixture: 'valid' } }
    : step === 'correct' && delivery ? { label: 'Düzeltilmiş teslimi hazırla', description: 'Önceki ret korunur. Hazır düzeltilmiş belgeyle yeni bir teslim denemesi açılır; sevkiyat ve teslim alma yeniden yapılır.', command: { kind: 'PREPARE_CORRECTED_DELIVERY', rejectedDeliveryId: delivery.id, correctedTemplateId: 'delivery-corrected' } } : null
  if (!action) return null
  const permission = evaluatePermission(state, catalog, actorId, requiredPermission(action.command, state))
  const error = permission.ok ? checkCommand(state, action.command, permission.context) : permission.code
  const disabled = !ready || !!pending || !!error || historical
  const canPreview = evaluatePermission(state, catalog, actorId, 'read_document').ok
  return <Card className="panel supply-action"><span className="section-label">SIRADAKİ İŞLEM</span><h2>{action.label}</h2><p className="helper-text">{action.description}</p><p className="signature-context">{getActor(actorId).name} · {getActor(actorId).role}</p>
    {step === 'quality' && canPreview && <details className="prepared-evidence" open><summary>Hazır kalite raporu</summary><label htmlFor="quality-template">Rapor seçimi</label><select id="quality-template" value={templateId} disabled={!!pending || !ready || !permission.ok} onChange={event => { setTemplateId(event.target.value); setResult(null) }}><option value="quality-passed">Uygun kalite raporu</option><option value="quality-failed">Uygun olmayan rapor</option></select><p>PARTİ-017 · 10 sensör modülü</p><p>{evidenceTemplate(templateId)?.result === 'passed' ? 'Görsel kontrol, bağlantı ve işlev testleri: uygun.' : 'İşlev testi: uygun değil. Sevkiyat açılmaz.'}</p><p>Kontrol sırası: içerik bütünlüğü → ECDSA → ML-DSA → ortak kayıt.</p>{quality?.result === 'failed' && <p className="rejection-reason">Önceki rapor uygun değil. Yeni uygun raporu seçin.</p>}</details>}
    {step === 'ship' && canPreview && <div className="prepared-evidence"><strong>Hazır teslim belgesi</strong><p>PARTİ-017 · 10 modül · Atlas Savunma</p><EvidenceLink versionId={lot?.specificationVersionId} label="Üretim dayanağı" /><p>ECDSA ve ML-DSA imzaları aynı teslim belgesine bağlanacak.</p></div>}
    {pending && <div className="inline-note"><p>{pending.resumeRequired ? 'İşlem devam onayı bekliyor. Aşağıdaki işlem akışından sürdürebilirsiniz.' : phaseLabels[pending.phase] + '. Sonuç henüz kesinleşmedi.'}</p></div>}
    {!permission.ok && actorId !== owner && <div className="review-handoff"><p>Bu adım {getActor(owner).name} profilinin yetkisindedir.</p><Button variant="outline" onClick={() => setActor(owner)}>{owner === 'actor-reviewer' ? 'Atlas Savunma profiline geç' : 'Vektor Sistemler profiline geç'}</Button></div>}
    {error && permission.ok && <p className="helper-text">{errorMessages[error]}</p>}
    {work.status === 'awaiting_approval' && <Link className="text-link" to={routes.document('doc-specification')}>Önce teknik onayları tamamla →</Link>}
    <Button className="wide-button" disabled={disabled} onClick={() => setResult(submit(action.command))}>{action.label}</Button>
    {step === 'accept' && delivery && <details className="delivery-reject"><summary>Teslimi reddet</summary><label htmlFor="delivery-reason">Ret gerekçesi</label><textarea id="delivery-reason" value={reason} maxLength={400} onChange={event => setReason(event.target.value)} disabled={!ready || !!pending || !permission.ok || historical} placeholder="Düzeltilmesi gereken durumu açıklayın." /><Button variant="outline" className="wide-button" disabled={disabled || reason.trim().length < 3} onClick={() => setResult(submit({ kind: 'REJECT_DELIVERY', deliveryId: delivery.id, reason, signatureFixture: 'valid' }))}>Reddi imzala ve kaydet</Button></details>}
    <CommandFeedback result={result} />
  </Card>
}
