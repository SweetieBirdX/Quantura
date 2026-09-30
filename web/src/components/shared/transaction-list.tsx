import { Activity } from 'lucide-react'
import { Link } from 'react-router'
import { routes } from '@/app/routes'
import { useDemoActions, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { getActor } from '@/data/catalog'
import { commandLabels, phaseLabels } from '@/domain/labels'
import { errorMessages } from '@/domain/errors'
import { targetId } from '@/domain/engine'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'

export function TransactionList({ target, targets }: { target?: string; targets?: string[] }) {
  const state = useDomainSelector(value => value)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const { resume } = useDemoActions()
  const transactions = state.transactionIds.map(id => state.transactions[id]!).filter(tx => (!target || targetId(tx.command) === target) && (!targets || targets.includes(targetId(tx.command)))).reverse()
  if (!transactions.length) return null
  return <Card className="panel transaction-panel"><div className="panel-heading"><div><h2>İşlem akışı</h2><p>Sonuç, ortak kayda eklendiğinde kesinleşir.</p></div><Activity size={20} /></div>
    <ol className="transaction-list">{transactions.map(tx => <li key={tx.id}>
      <div className="transaction-heading"><strong>{commandLabels[tx.command.kind]}</strong><StatusBadge status={tx.phase === 'committed' ? 'active' : 'waiting'} label={tx.resumeRequired && tx.phase !== 'waiting_network' ? 'Devam onayı bekliyor' : phaseLabels[tx.phase]} /></div>
      <p>{getActor(tx.actorContext.actorId).name} · {getActor(tx.actorContext.actorId).role}</p>
      <div className="transaction-steps" aria-label="İşlem aşamaları">{(['queued', 'validating', 'endorsed', 'ordered', 'committing', 'committed'] as const).map((phase, index, phases) => <span key={phase} className={index <= phases.indexOf(tx.phase === 'waiting_network' || tx.phase === 'rejected' ? tx.checkpoint : tx.phase) ? 'is-reached' : ''} title={phaseLabels[phase]} />)}</div>
      {tx.failureCode && <p className="transaction-reason">{errorMessages[tx.failureCode]}</p>}
      {tx.resumeRequired && <div className="transaction-resume"><p>Devam ederken yetki, belge sürümü ve bağlantılar yeniden kontrol edilir.</p><Button variant="outline" disabled={!ready} onClick={() => resume(tx.id)}>İşleme devam et</Button></div>}
      <details><summary>İşlem referansı</summary><code>{tx.id}</code>{tx.blockId && <p>Ortak kayıt #{state.blocks[tx.blockId]?.height}</p>}</details>
      <Link className="text-link" to={routes.networkTransaction(tx.id)}>Ağda bu işlemi izle →</Link>
    </li>)}</ol>
  </Card>
}
