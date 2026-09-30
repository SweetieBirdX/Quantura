import { useState } from 'react'
import { FileSignature, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import { evaluatePermission } from '@/domain/permissions'
import { nextDocumentAction, pendingForVersion } from '@/domain/document-selectors'
import type { DocumentVersion } from '@/domain/document-selectors'
import { signatureFixtureSchema } from '@/domain/schemas'
import type { SignatureFixture, Variant } from '@/domain/schemas'
import { signatureStatuses } from '@/domain/engine'
import type { CommandResult } from '@/domain/errors'
import { CommandFeedback } from '@/components/shared/command-feedback'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { routes } from '@/app/routes'
import { ReviewDecisionForm } from './review-decision-form'

const fixtureLabels: Record<SignatureFixture, string> = {
  valid: 'İki imza da geçerli', missing_ecdsa: 'ECDSA imzası eksik', invalid_ecdsa: 'ECDSA imzası geçersiz',
  missing_pq: 'ML-DSA imzası eksik', invalid_pq: 'ML-DSA imzası geçersiz',
}
export function SignaturePanel({ version, accessible, verificationId, variant }: { version: DocumentVersion; accessible: boolean; verificationId: string | undefined; variant: Variant }) {
  const [fixture, setFixture] = useState<SignatureFixture>('valid')
  const [result, setResult] = useState<CommandResult | null>(null)
  const state = useDomainSelector(value => value)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const actorId = useDemoSelector(value => value.selectedActorId)
  const { submit } = useDemoActions()
  const action = nextDocumentAction(version)
  const work = state.entities.workOrders['work-order-017']!
  if (!action) return version.reviewStatus === 'approved' ? <Card className="panel approval-complete"><ShieldCheck size={25} /><h2>Onaylı sürüm yürürlükte</h2><p>İki kurumun kararı ortak kayda eklendi. İş emri bu şartname sürümüne bağlı.</p><Link className="text-link" to={routes.lot('lot-017')}>{work.status === 'ready' ? 'Üretime hazır iş emrini aç →' : 'Bağlı üretim ve teslim kaydını aç →'}</Link></Card> : null
  const permitted = evaluatePermission(state, catalog, actorId, action.permission).ok
  const pending = pendingForVersion(state, version.id)
  const components = signatureStatuses(fixture)
  const canSend = ready && permitted && accessible && !pending && (action.kind !== 'submit' || !!verificationId)
  const reason = !ready ? 'Bu sekme salt okunur.' : pending ? 'Bu sürümün işlemi kesinleşmeden yeni karar verilemez.'
    : !permitted ? 'Bu adım ' + action.organization + ' yetkili profilinin kararıyla ilerler.'
    : !accessible ? 'Önce bu sürüm için belge erişiminizi doğrulayın.'
    : action.kind === 'submit' && !verificationId ? 'Seçilen içeriğin bütünlük kontrolü başarılı olmalı.'
    : 'İki imza aynı belge sürümüne ve bu işleme bağlanır. Kurum kararı ağda kesinleşince geçerli olur.'
  const send = () => {
    if (action.kind === 'submit' && verificationId) setResult(submit({ kind: 'SUBMIT_SPECIFICATION', versionId: version.id, verificationId, contentVariant: variant, signatureFixture: fixture }))
    else if (action.kind !== 'submit') setResult(submit({ kind: 'APPROVE_SPECIFICATION', versionId: version.id, approvalStage: action.kind, signatureFixture: fixture }))
  }
  return <Card className="panel signature-panel"><div className="panel-heading"><div><span className="section-label">{action.kind === 'submit' ? 'ONAYA GÖNDERİM' : action.kind === 'prime' ? 'ANA YÜKLENİCİ KARARI' : 'SON TEKNİK ONAY'}</span><h2>Hibrit imza</h2></div><FileSignature size={21} /></div>
    <p className="signature-context">{getActor(actorId).name} · {getOrganization(getActor(actorId).organizationId)?.name ?? 'Kurum bağlantısı yok'}<br />Teknik Şartname · v{version.versionLabel}</p>
    <ol className="signature-components">{[
      { name: 'ECDSA', detail: 'Klasik imza', status: components.ecdsaStatus },
      { name: 'ML-DSA', detail: 'Post-kuantum imza', status: components.mlDsaStatus },
    ].map((item, index) => <li key={item.name} className={result?.kind === 'denied' && item.status !== 'valid' ? 'is-invalid' : ''}><span className="step-token">0{index + 1}</span><div><strong>{item.name}</strong><small>{item.detail}</small></div><span>{item.status === 'missing' ? 'Eksik örnek' : item.status === 'invalid' ? 'Geçersiz örnek' : 'Hazır'}</span></li>)}</ol>
    <details className="fixture-controls"><summary>İmza kontrol seçenekleri</summary><label htmlFor="signature-fixture">İmza örneği</label><select id="signature-fixture" value={fixture} disabled={!ready || !!pending || !permitted} onChange={event => { const parsed = signatureFixtureSchema.safeParse(event.target.value); if (parsed.success) { setFixture(parsed.data); setResult(null) } }}>{signatureFixtureSchema.options.map(value => <option key={value} value={value}>{fixtureLabels[value]}</option>)}</select></details>
    <p className="helper-text">{reason}</p><Button className="wide-button" disabled={!canSend} onClick={send}>{action.label}</Button><CommandFeedback result={result} />
    {action.kind !== 'submit' && permitted && <ReviewDecisionForm versionId={version.id} enabled={canSend} />}
  </Card>
}
