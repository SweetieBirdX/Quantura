import { useId, useState } from 'react'
import { Link } from 'react-router'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import { evaluatePermission } from '@/domain/permissions'
import { credentialActivity } from '@/domain/recovery-selectors'
import type { CommandResult } from '@/domain/errors'
import { routes } from '@/app/routes'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/shared/status-badge'
import { CommandFeedback } from '@/components/shared/command-feedback'
import { TransactionList } from '@/components/shared/transaction-list'

export function CredentialManagement({ requestedId }: { requestedId: string | null }) {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const manager = evaluatePermission(state, catalog, actorId, 'manage_credentials').ok
  const candidates = Object.values(state.entities.credentials).filter(item => item.actorId !== actorId)
  const [selectedId, setSelectedId] = useState(requestedId ?? candidates[0]?.id ?? '')
  if (!manager && !requestedId) return null
  const credential = state.entities.credentials[selectedId]
  const readable = manager || credential?.actorId === actorId || evaluatePermission(state, catalog, actorId, 'audit').ok
  if (!credential || !readable) return <Card className="panel empty-state"><h2>Yetki kaydı görüntülenemiyor</h2><p>İstenen kayıt bulunamadı veya bu profilin kapsamı dışında.</p><Link className="text-link" to={routes.identity}>Kendi yetkimi incele →</Link></Card>
  return <section className="credential-management" aria-label="Proje yetkileri">
    <Card className="panel"><h2>{manager ? 'Proje yetkilerini yönet' : 'İlgili yetki kaydı'}</h2>
      <p className="helper-text">Yetki iptali, sonraki erişim ve işlemlere uygulanır. Önceki imzalar, kararlar ve kayıtlar korunur.</p>
      {manager && <label className="credential-picker">İncelenen yetki<select value={selectedId} onChange={event => setSelectedId(event.target.value)}>
        {credential.actorId === actorId && <option value={credential.id}>{getActor(actorId).name} · Kendi yetkiniz</option>}
        {candidates.map(item => <option key={item.id} value={item.id}>{getActor(item.actorId).name} · {getOrganization(getActor(item.actorId).organizationId)?.name}{item.revokedAt ? ' · İptal edilmiş' : ''}</option>)}
      </select></label>}
      <CredentialDetail key={selectedId} credentialId={selectedId} manager={manager && credential.actorId !== actorId} />
    </Card><TransactionList target={selectedId} />
  </section>
}

function CredentialDetail({ credentialId, manager }: { credentialId: string; manager: boolean }) {
  const id = useId()
  const [reason, setReason] = useState('')
  const [result, setResult] = useState<CommandResult | null>(null)
  const state = useDomainSelector(value => value)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const { submit } = useDemoActions()
  const credential = state.entities.credentials[credentialId]!
  const actor = getActor(credential.actorId)
  const { pending, committed, affected } = credentialActivity(state, credentialId)
  const revoked = !!credential.revokedAt
  const savedReason = committed && 'reason' in committed.command ? committed.command.reason : null
  return <div className="credential-detail"><div className="panel-heading"><div><h3>{actor.name}</h3><p>{actor.role} · {getOrganization(actor.organizationId)?.name}</p></div>
    <StatusBadge status={revoked ? 'error' : pending ? 'waiting' : 'active'} label={revoked ? 'Yetki iptal edildi' : pending ? 'İptal işlemi bekliyor' : 'Yetki aktif'} /></div>
    {revoked ? <><p>Bu yetkiyle yeni erişim ve onay işlemi yapılamaz. Bekleyen işlemler devam ettirilirken yetki yeniden kontrol edilir.</p>
      {savedReason && <blockquote>{savedReason}</blockquote>}
      {committed && <p>İptal kararı: {getActor(committed.actorContext.actorId).name} · Ortak kayıt #{state.blocks[committed.blockId!]?.height}</p>}</>
      : pending ? <p role="status">İptal henüz kesinleşmedi. Yetki, işlem ortak kayda eklenene kadar aktif kalır. İşlemin durumunu aşağıdan takip edebilirsiniz.</p>
        : manager && <div className="review-decision-form"><label htmlFor={id}>İptal gerekçesi</label>
          <textarea id={id} rows={3} maxLength={400} value={reason} disabled={!ready} aria-describedby={id + '-hint'} onChange={event => { setReason(event.target.value); setResult(null) }} />
          <p id={id + '-hint'}>3–400 karakter. Karar ve gerekçe denetim geçmişine kaydedilir.</p>
          <Button variant="outline" disabled={!ready || reason.trim().length < 3 || reason.trim().length > 400} onClick={() => setResult(submit({ kind: 'REVOKE_CREDENTIAL', credentialId, reason }))}>Yetkiyi iptal et</Button>
        </div>}
    {!!affected.length && <div className="inline-note"><p>Bu yetkiyle başlatılmış {affected.length} bekleyen işlem var. Her biri devam ederken güncel yetkiyle yeniden kontrol edilir.</p>
      {affected.map(tx => <Link key={tx.id} className="text-link" to={routes.networkTransaction(tx.id)}>Bekleyen işlemi ağda aç →</Link>)}</div>}
    <CommandFeedback result={result} /><Link className="text-link" to={routes.auditTarget(credentialId)}>Yetkinin denetim izini aç →</Link>
  </div>
}
