import { Link, useParams } from 'react-router'
import { ArrowLeft, Check, ScrollText } from 'lucide-react'
import { useDomainSelector } from '@/app/use-demo'
import { contractConditions, selectSupply } from '@/domain/supply-selectors'
import { getActor } from '@/data/catalog'
import { routes } from '@/app/routes'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/status-badge'
import { PageHeading } from '@/components/shared/page-heading'
import { EvidenceLink } from './supply-page'

export function ContractPage() {
  const { contractId } = useParams()
  const state = useDomainSelector(value => value)
  const { contract, work, lot, payment } = selectSupply(state)
  const conditions = contractConditions(state)
  if (contractId !== contract.id) return <Card className="panel empty-state"><h1>Sözleşme bulunamadı</h1><Link to={routes.workflow}>İş akışına dön</Link></Card>
  const decision = payment ? state.entities.deliveryDecisions[payment.acceptanceDecisionId] : undefined
  const tx = payment ? state.transactions[payment.transactionId] : undefined
  return <><Link className="back-link" to={routes.workflow}><ArrowLeft size={16} />Belge ve iş akışı</Link><PageHeading eyebrow="SÖZLEŞME / PROJE K-17" title="Sözleşme koşulları" description="Her koşul, kesinleşmiş bir iş kaydına dayanır." action={<StatusBadge status={payment ? 'active' : 'waiting'} label={payment ? 'Koşullar sağlandı' : 'Koşullar bekleniyor'} />} />
    <div className="supply-layout"><div className="stack"><Card className="panel"><div className="panel-heading"><div><h2>Tedarik sözleşmesi</h2><p>Atlas Savunma ↔ Vektor Sistemler</p></div><ScrollText size={24} /></div><dl className="supply-facts"><div><dt>Taahhüt</dt><dd>10 sensör modülü</dd></div><div><dt>Parti</dt><dd><Link className="text-link" to={routes.lot('lot-017')}>PARTİ-017 →</Link></dd></div><div><dt>Üretilen</dt><dd>{lot?.producedQuantity ?? 0} modül</dd></div><div><dt>İş emri</dt><dd>{work.status === 'completed' ? 'Tamamlandı' : 'Devam ediyor'}</dd></div></dl><div className="evidence-links"><EvidenceLink versionId="version-contract-1-0" /><EvidenceLink versionId={work.approvedVersionId} label="Onaylı şartname" /></div></Card>
      <Card className="panel"><h2>Sözleşmenin üç koşulu</h2><p className="helper-text">{conditions.filter(item => item.complete).length} / 3 koşul sağlandı. Önceki reddedilmiş teslimlerin miktarı toplama eklenmez.</p><ol className="contract-conditions">{conditions.map((condition, index) => <li key={condition.key}><span className={'step-token' + (condition.complete ? ' is-complete' : '')}>{condition.complete ? <Check size={16} /> : index + 1}</span><div><h3>{condition.title}</h3><p>{condition.detail}</p>{condition.versionId && <EvidenceLink versionId={condition.versionId} />}{condition.deliveryId && <Link className="text-link" to={routes.lot('lot-017') + '?delivery=' + encodeURIComponent(condition.deliveryId)}>Teslim ve karar kaydını aç →</Link>}</div><StatusBadge status={condition.complete ? 'active' : 'locked'} label={condition.complete ? 'Sağlandı' : 'Bekliyor'} /></li>)}</ol></Card>
    </div><Card className={'panel payment-card' + (payment ? ' approval-complete' : '')}><span className="section-label">SÖZLEŞME SONUCU</span><h2>{payment ? 'Sözleşme koşulları sağlandı' : 'Sözleşme koşulları bekleniyor'}</h2><p>{payment ? 'Ödeme tetikleme kaydı otomatik oluşturuldu. Kayıt, imzalı kabul ve sözleşmenin dayanaklarıyla aynı işleme bağlıdır.' : '10 adet teslim, başarılı kalite kontrolü ve imzalı kabul tamamlandığında ödeme tetikleme kaydı otomatik oluşturulur.'}</p>{payment && <><dl className="detail-list"><div><dt>Kabul eden</dt><dd>{decision ? getActor(decision.actorId).name : '—'}</dd></div><div><dt>Dayanak miktar</dt><dd>10 modül · PARTİ-017</dd></div><div><dt>Ortak kayıt</dt><dd>#{tx?.blockId ? state.blocks[tx.blockId]?.height : '—'}</dd></div></dl><Link className="text-link" to={routes.lot(payment.lotId) + '?delivery=' + encodeURIComponent(payment.acceptedDeliveryId)}>İmzalı kabulü incele →</Link><details className="payment-reference"><summary>Tetikleme ve işlem referansları</summary><p>Tetikleme kaydı</p><code>{payment.id}</code><p>Kabul işlemi</p><code>{payment.transactionId}</code></details></>}<Link className="text-link" to={routes.auditTarget(contractId ?? 'contract-k17')}>Denetim izini aç →</Link></Card></div>
  </>
}
