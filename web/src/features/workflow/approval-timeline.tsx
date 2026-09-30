import { Building2, Check } from 'lucide-react'
import { useDemoSelector, useDomainSelector } from '@/app/use-demo'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import type { DocumentVersion } from '@/domain/document-selectors'
import { isPending } from '@/domain/engine'
import { eligibleActors } from '@/domain/recovery-selectors'
import { phaseLabels, commandLabels } from '@/domain/labels'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/shared/status-badge'

export function ApprovalTimeline({ version }: { version: DocumentVersion }) {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const setActor = useDemoSelector(value => value.setActor)
  const steps = [
    { key: 'submit', title: 'Alt yüklenici gönderimi', org: 'org-subcontractor' },
    { key: 'prime', title: 'Ana yüklenici onayı', org: 'org-prime' },
    { key: 'authority', title: 'Proje otoritesi onayı', org: 'org-authority' },
  ] as const
  const transactions = state.transactionIds.map(id => state.transactions[id]!).filter(tx => 'versionId' in tx.command && tx.command.versionId === version.id)
  const current = state.entities.documents[version.documentId]?.candidateVersionId === version.id
  const permission = version.reviewStatus === 'awaiting_prime' ? 'review_prime' : version.reviewStatus === 'awaiting_authority' ? 'review_authority' : null
  const handoff = current && permission ? eligibleActors(state, catalog, permission)[0]?.id : undefined
  const stopped = ['revision_requested', 'rejected'].includes(version.reviewStatus)
  return <Card className="panel approval-timeline"><div className="panel-heading"><div><h2>Kurum onayları</h2><p>Teknik Şartname · v{version.versionLabel}. İş onayı ile ağ kaydı ayrı adımlardır.</p></div><Building2 size={21} /></div>
    <ol>{steps.map((step, index) => {
      const tx = transactions.find(item => step.key === 'submit' ? item.command.kind === 'SUBMIT_SPECIFICATION' && item.phase !== 'rejected'
        : ['APPROVE_SPECIFICATION', 'REQUEST_REVISION', 'REJECT_SPECIFICATION'].includes(item.command.kind) && item.actorContext.organizationId === step.org && item.phase !== 'rejected')
      const committed = tx?.phase === 'committed'
      const approval = Object.values(state.entities.approvals).find(item => item.versionId === version.id && item.stage === step.key)
      const approved = committed && (!approval || approval.decision === 'approved')
      const label = committed ? approval?.decision === 'revision_requested' ? 'Revizyon istendi' : approval?.decision === 'rejected' ? 'Reddedildi' : 'Kesinleşti'
        : tx && isPending(tx) ? (tx.resumeRequired ? 'Devam bekliyor' : phaseLabels[tx.phase]) : stopped ? 'Bu sürümde durduruldu' : 'Bekliyor'
      return <li key={step.key}><span className={'timeline-token' + (approved ? ' is-complete' : '')}>{approved ? <Check size={16} /> : index + 1}</span><div><strong>{step.title}</strong><p>{getOrganization(step.org)?.name}</p>{tx && <small>{getActor(tx.actorContext.actorId).name}{tx.blockId ? ' · Ortak kayıt #' + state.blocks[tx.blockId]?.height : ' · İşlem sürüyor'}</small>}{approval?.reason && <small>{approval.reason}</small>}</div><StatusBadge status={approved ? 'active' : committed ? 'error' : 'locked'} label={label} /></li>
    })}</ol>
    {current && permission && !handoff && <p className="helper-text">Bu kurum kararı için geçerli yetkisi olan bir profil bulunmuyor. Yeni gösterim için Demoyu sıfırla kullanılabilir.</p>}
    {handoff && handoff !== actorId && <div className="review-handoff"><p>Sonraki karar: {getActor(handoff).name} · {getOrganization(getActor(handoff).organizationId)?.name}</p><Button variant="outline" onClick={() => setActor(handoff)}>{handoff === 'actor-reviewer' ? 'Atlas Savunma incelemesine geç' : 'Proje Otoritesi incelemesine geç'}</Button></div>}
  </Card>
}
export function SignatureHistory({ versionId }: { versionId: string }) {
  const state = useDomainSelector(value => value)
  const entries = state.transactionIds.map(id => state.transactions[id]!).filter(tx => tx.signatureBundleId && state.entities.signatures[tx.signatureBundleId]?.versionId === versionId)
  if (!entries.length) return null
  return <Card className="panel signature-history"><h2>Sürüme bağlı imzalar</h2><p className="helper-text">İmzalar, iş kararı ve ortak kayda eklenme durumu birlikte incelenir.</p>{entries.map(tx => {
    const signature = state.entities.signatures[tx.signatureBundleId!]!
    return <details key={tx.id}><summary>{getActor(signature.actorId).name} · {commandLabels[tx.command.kind]}</summary><div className="signature-history-components"><span>ECDSA: {signature.ecdsaStatus === 'valid' ? 'Geçerli' : 'Geçersiz'}</span><span>ML-DSA: {signature.mlDsaStatus === 'valid' ? 'Geçerli' : 'Geçersiz'}</span></div><p>{getOrganization(tx.actorContext.organizationId)?.name} · Sürüm {state.entities.versions[signature.versionId]?.versionLabel}</p><p>İşlem durumu: {phaseLabels[tx.phase]}</p><code>{tx.id}</code></details>
  })}</Card>
}
