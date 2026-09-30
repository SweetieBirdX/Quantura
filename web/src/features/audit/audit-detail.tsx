import { useState } from 'react'
import { Link } from 'react-router'
import { CheckCircle2, GitBranch } from 'lucide-react'
import { useDomainSelector } from '@/app/use-demo'
import { routes } from '@/app/routes'
import { recordRoute } from '@/app/record-routes'
import { catalog, getActor } from '@/data/catalog'
import type { AuditEvent } from '@/domain/schemas'
import { eventReason, eventTargets } from '@/domain/audit-selectors'
import { verifyAuditProof } from '@/domain/audit-proof'
import { errorMessages } from '@/domain/errors'
import { eventLabels, phaseLabels } from '@/domain/labels'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/shared/status-badge'

export function AuditDetail({ event, visible }: { event: AuditEvent; visible: AuditEvent[] }) {
  const state = useDomainSelector(value => value)
  const [checked, setChecked] = useState(false)
  const actor = getActor(event.actorId)
  const org = catalog.organizations.find(item => item.id === actor.organizationId)
  const tx = event.transactionId ? state.transactions[event.transactionId] : undefined
  const signature = tx?.signatureBundleId ? state.entities.signatures[tx.signatureBundleId] : undefined
  const block = event.blockId ? state.blocks[event.blockId] : undefined
  const batch = event.batchId ? state.proofBatches[event.batchId] : undefined
  const reason = eventReason(state, event)
  const verification = verifyAuditProof(state, event.id)
  const targets = eventTargets(state, event)
  const links = targets.filter(id => !state.entities.documents[id] || !targets.some(target => state.entities.versions[target]?.documentId === id))
    .map(id => ({ id, ...recordRoute(state, id) })).filter((item, i, all) => all.findIndex(other => other.href === item.href) === i)
  return <div className="audit-detail stack"><Card className="panel"><span className="section-label">OLAY {event.sequence.toString().padStart(2, '0')} / KAYIT AYRINTISI</span><h2>{eventLabels[event.kind] ?? event.kind}</h2>
    <dl className="supply-facts"><div><dt>İşlem sahibi</dt><dd>{actor.name}</dd></div><div><dt>Kurum</dt><dd>{org?.name ?? 'Proje dışı profil'}</dd></div><div><dt>Kayıt zamanı</dt><dd><time dateTime={event.at}>{new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'medium' }).format(new Date(event.at))}</time></dd></div><div><dt>İşlem sonucu</dt><dd>{event.outcome === 'denied' ? 'Engellendi · iş sonucu oluşmadı' : 'Kaydedildi'}</dd></div></dl>
    {event.reasonCode && <p className="rejection-reason">{errorMessages[event.reasonCode]}</p>}{reason && <blockquote className="audit-reason"><strong>Karar gerekçesi</strong><p>{reason}</p></blockquote>}
    {event.kind === 'delivery_rejected' || event.kind === 'specification_rejected' ? <p className="inline-note">Kayda geçen karar rettir. Kayıt bütünlüğünün doğrulanması bu kararı kabule dönüştürmez.</p> : null}
    {signature && <p className="signature-checks">Karar imzası · ECDSA {signature.ecdsaStatus === 'valid' ? 'geçerli' : 'geçersiz'} · ML-DSA {signature.mlDsaStatus === 'valid' ? 'geçerli' : 'geçersiz'}</p>}
    <h3>İlişkili kayıtlar</h3><div className="audit-links">{links.map(link => <Link key={link.href} to={link.href} className="text-link">{link.label} →</Link>)}</div>
    <details className="record-reference"><summary>Olay ve hedef referansları</summary><p>Olay</p><code>{event.id}</code><p>Hedef</p><code>{event.targetId}</code></details>
  </Card>
  <Card className="panel"><div className="panel-heading"><div><h2>İşlemden ortak kayda</h2><p>İş kararı ile ağda kesinleşme ayrı adımlardır.</p></div></div>
    {tx ? <><p><StatusBadge status={tx.phase === 'committed' ? 'active' : 'waiting'} label={phaseLabels[tx.phase]} /></p><Link className="text-link" to={routes.networkTransaction(tx.id)}>Ağdaki aynı işlemi aç →</Link><code className="record-id">{tx.id}</code></> : <p>Bu olay yerel bir kontroldür; ağ işlemi veya kesinleşmiş blok üretmez.</p>}
    {block && batch && <div className="block-facts"><Link className="text-link" to={routes.auditBlock(block.id)}>Blok #{block.height} →</Link><Link className="text-link" to={routes.auditBatch(batch.id)}>Kayıt grubu · {batch.eventIds.length} olay →</Link><p>Önceki blok: {block.previousBlockId ? <Link to={routes.auditBlock(block.previousBlockId)}>#{state.blocks[block.previousBlockId]?.height}</Link> : 'Başlangıç'}</p><details className="record-reference"><summary>Blok ve grup referansları</summary><code>{block.id}</code><code>{batch.id}</code><code>{block.mockDigestRef}</code></details></div>}
  </Card>
  <Card className="panel proof-panel"><div className="panel-heading"><div><h2><GitBranch size={19} /> Kayıt bütünlüğü</h2><p>Olaydan Merkle köküne uzanan bağlantı.</p></div></div>
    {batch && block ? <><p>{batch.eventIds.length} olay aynı kayıt grubunda, blok #{block.height} içinde kesinleşti.</p>
      <div className="proof-chain"><div><small>SEÇİLİ OLAY / YAPRAK</small><strong>Olay {event.sequence}</strong><code>{batch.leafRefs[batch.eventIds.indexOf(event.id)]}</code></div>
        {batch.pathsByEventId[event.id]?.map((step, index) => <div key={index}><small>ADIM {index + 1} / {step.side === 'left' ? 'SOL' : 'SAĞ'} KARDEŞ</small><code>{step.siblingRef}</code><p>Sıralı birleşim → üst düğüm</p></div>)}
        <div className="proof-root"><small>MERKLE KÖKÜ / BLOK #{block.height}</small><code>{batch.rootRef}</code>{batch.eventIds.length === 1 && <p>Tek olaylı grupta yaprak doğrudan köktür.</p>}</div></div>
      <Button className="wide-button" onClick={() => setChecked(true)}>Kayıt bütünlüğünü doğrula</Button>
      {checked && <p className={verification === 'valid' ? 'proof-result' : 'rejection-reason'} role="status">{verification === 'valid' ? <><CheckCircle2 size={18} /> Kayıt bağlantısı doğrulandı. Yaprak, kanıt yolu, kök ve blok aynı gruba ait.</> : 'Kayıt bağlantıları eşleşmiyor.'}</p>}
      <p className="proof-scope">Bu kontrol, olayın bu kayıt grubuna bağlı olduğunu gösterir. İş kararının doğruluğu ve belge içeriğinin onayı kendi kayıtlarından incelenir.</p>
      <details className="record-reference"><summary>Gruptaki olaylar</summary><ul>{visible.filter(item => item.batchId === batch.id).map(item => <li key={item.id}><Link to={routes.auditEvent(item.id)}>Olay {item.sequence} · {eventLabels[item.kind] ?? item.kind}</Link></li>)}</ul></details>
    </> : <div className="proof-local"><h3>Henüz ortak kayda bağlı değil.</h3><p>Bu yerel olay için blok, Merkle kökü veya kesinleşmiş kanıt bulunmuyor.</p></div>}
  </Card></div>
}
