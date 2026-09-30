import { useState } from 'react'
import { documentMetadata } from '@/domain/evidence'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowLeft, FileText, LockKeyhole, ShieldCheck } from 'lucide-react'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import { digestDisplay } from '@/data/document-content'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { nextDocumentAction, pendingForVersion, resolveDocument, selectDocumentAccess, selectVerification } from '@/domain/document-selectors'
import { reviewLabels } from '@/domain/labels'
import type { CommandResult } from '@/domain/errors'
import type { Variant } from '@/domain/schemas'
import { routes } from '@/app/routes'
import { PageHeading } from '@/components/shared/page-heading'
import { StatusBadge } from '@/components/shared/status-badge'
import { CommandFeedback } from '@/components/shared/command-feedback'
import { TransactionList } from '@/components/shared/transaction-list'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AccessRecovery } from '@/components/shared/access-recovery'
import { RevisionPanel, VersionHistory } from './revision-panel'
import { DocumentPreview } from './document-preview'
import { StorageDetails } from './storage-details'
import { SignaturePanel } from './signature-panel'
import { ApprovalTimeline, SignatureHistory } from './approval-timeline'

export function DocumentPage() {
  const { documentId } = useParams()
  const [params] = useSearchParams()
  const actorId = useDemoSelector(state => state.selectedActorId)
  const state = useDomainSelector(value => value)
  const target = resolveDocument(state, documentId ?? '', params.get('version'))
  const doc = documentMetadata(state, catalog, documentId ?? '')
  if (!target || !doc) return <Card className="panel empty-state"><FileText size={36} /><h1>Belge veya sürüm bulunamadı</h1><p>İstenen sürüm bu belgeye ait değil ya da proje dosyasında yer almıyor.</p><Link to={routes.workflow} className="text-link">Proje belgelerine dön <ArrowLeft size={16} /></Link></Card>
  return <DocumentDetail key={actorId + ':' + target.version.id} documentId={doc.id} versionId={target.version.id} />
}
function DocumentDetail({ documentId, versionId }: { documentId: string; versionId: string }) {
  const [result, setResult] = useState<CommandResult | null>(null)
  const [variant, setVariant] = useState<Variant>('original')
  const state = useDomainSelector(value => value)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const actor = getActor(useDemoSelector(value => value.selectedActorId))
  const { submit } = useDemoActions()
  const doc = documentMetadata(state, catalog, documentId)!
  const record = state.entities.documents[documentId]!
  const version = state.entities.versions[versionId]!
  const access = selectDocumentAccess(state, catalog, actor.id, version.id)
  const verification = selectVerification(state, actor.id, version.id, variant)
  const pending = pendingForVersion(state, version.id)
  const current = record.candidateVersionId === version.id
  const mayChooseVariant = doc.id === 'doc-specification' && version.reviewStatus === 'draft'
  const inspectedVariant = mayChooseVariant ? variant : 'original'
  const validCheck = verification?.integrityResult === 'valid' && verification.contentVariant === inspectedVariant
  const action = nextDocumentAction(version)
  return <><Link to={routes.workflow} className="back-link"><ArrowLeft size={16} />Proje belgeleri</Link><PageHeading eyebrow={doc.code + ' / SÜRÜM ' + version.versionLabel} title={doc.title} description="Proje K-17 · Sensör Modülü Tedariki" action={<StatusBadge status={version.reviewStatus === 'approved' ? 'active' : 'waiting'} label={version.id.startsWith('version-evidence-') ? 'Kayda alındı' : version.reviewStatus === 'approved' ? 'Onaylandı · Yürürlükte' : reviewLabels[version.reviewStatus]} />} />
    <VersionHistory documentId={doc.id} selectedId={version.id} />
    {!current && <div className="inline-note"><p>Geçmiş bir sürümü inceliyorsunuz. İşlemler güncel aday sürüm üzerinden ilerler. <Link to={routes.document(doc.id)} className="text-link">Güncel sürüme geç →</Link></p></div>}
    <div className="document-layout p3-document-layout"><div className="stack">{access.granted ? <DocumentPreview doc={doc} version={version} variant={inspectedVariant} /> : <Card className="paper-panel empty-state"><LockKeyhole size={38} /><h2>{access.permission.ok ? 'Belgeyi güvenle açın' : 'Belge içeriğine erişim yok'}</h2><p>{access.permission.ok ? 'Hazır belgenin içeriğini açmak için bu projeye erişim yetkinizi doğrulayın.' : actor.name + ' profili bu belgenin içeriğini görüntüleyemez.'}</p><Link className="text-link" to={routes.identityRequest(doc.id, version.id)}>Kimlik ve yetkiyi incele</Link>{!access.permission.ok && <AccessRecovery />}</Card>}
      <StorageDetails doc={doc} version={version} />
      {doc.id === 'doc-specification' && <ApprovalTimeline version={version} />}
      <SignatureHistory versionId={version.id} />
    </div><aside className="document-side">
      <Card className="panel document-check-panel"><div className="panel-heading"><div><span className="section-label">BELGE KONTROLLERİ</span><h2>Erişim ve bütünlük</h2></div><ShieldCheck size={21} /></div>
        <p className="helper-text">{getOrganization(doc.ownerId)?.name} · Sürüm {version.versionLabel}</p>
        <Button variant="outline" disabled={!ready || access.granted} className="wide-button" onClick={() => setResult(submit({ kind: 'VERIFY_ACCESS', versionId: version.id, purpose: 'read_document' }))}>{access.granted ? 'Erişim doğrulandı' : 'Erişimi doğrula'}</Button>
        {mayChooseVariant && access.granted && <fieldset className="content-choice" disabled={!ready || !!pending}><legend>İncelenen içerik</legend>{(['original', 'tampered'] as const).map(value => <label key={value}><input type="radio" name="content-variant" value={value} checked={variant === value} onChange={() => { setVariant(value); setResult(null) }} />{value === 'original' ? 'Orijinal belge' : 'Değiştirilmiş örnek'}</label>)}</fieldset>}
        <dl className="detail-list digest-details"><div><dt>Beklenen içerik özeti</dt><dd><code>{digestDisplay(version.expectedDigestRef)}</code></dd></div><div><dt>İncelenen içeriğin özeti</dt><dd><code>{access.granted && verification && verification.contentVariant === inspectedVariant ? digestDisplay(verification.actualDigestRef) : 'Kontrol bekliyor'}</code></dd></div></dl>
        <Button variant="outline" className="wide-button" disabled={!ready || !access.granted || !current || !!pending || !!validCheck} onClick={() => setResult(submit({ kind: 'VERIFY_INTEGRITY', versionId: version.id, contentVariant: inspectedVariant }))}>{validCheck ? 'Bütünlük doğrulandı' : 'Bütünlüğü doğrula'}</Button>
        {access.granted && verification && verification.contentVariant === inspectedVariant && <div className="integrity-result"><StatusBadge status={validCheck ? 'active' : 'error'} label={validCheck ? 'İçerik özeti eşleşiyor' : 'İçerik özeti uyuşmuyor'} /></div>}
        <p className="helper-text">Bütünlük kontrolü içerik değişikliğini denetler. Teknik kabul, kurum onaylarıyla tamamlanır.</p><CommandFeedback result={result} />
      </Card>
      {doc.id === 'doc-specification' && <RevisionPanel key={actor.id + ':' + version.id} versionId={version.id} />}
      {doc.id === 'doc-specification' && current && <SignaturePanel key={actor.id + ':' + version.id + ':' + inspectedVariant + ':' + action?.kind} version={version} accessible={access.granted} verificationId={validCheck ? verification?.id : undefined} variant={inspectedVariant} />}
    </aside></div><Link className="text-link" to={routes.auditTarget(version.id)}>Bu sürümün denetim izini aç →</Link><TransactionList targets={[version.id, doc.id]} />
  </>
}
