import { useState } from 'react'
import { documentMetadata } from '@/domain/evidence'
import { Fingerprint, Building2, Eye, EyeOff, ShieldCheck, Check } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import { credentialChecks, resolveDocument, selectAccessProof, selectDocumentAccess } from '@/domain/document-selectors'
import { scenarioTime } from '@/domain/permissions'
import type { CommandResult } from '@/domain/errors'
import { PageHeading } from '@/components/shared/page-heading'
import { StatusBadge } from '@/components/shared/status-badge'
import { CommandFeedback } from '@/components/shared/command-feedback'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { routes } from '@/app/routes'
import { CredentialManagement } from './credential-management'
import { AccessRecovery } from '@/components/shared/access-recovery'

export function IdentityPage() {
  const actorId = useDemoSelector(state => state.selectedActorId)
  const state = useDomainSelector(value => value)
  const [params] = useSearchParams()
  const target = resolveDocument(state, params.get('document') ?? 'doc-specification', params.get('version'))
  if (!target) return <Card className="panel empty-state"><h1>Erişim isteği bulunamadı</h1><p>Belge ve sürüm bu projede eşleşmiyor.</p><Link className="text-link" to={routes.workflow}>Proje belgelerine dön</Link></Card>
  return <><IdentityDetail key={actorId + ':' + target.version.id} versionId={target.version.id} /><CredentialManagement key={actorId + ':' + params.get('credential')} requestedId={params.get('credential')} /></>
}
function IdentityDetail({ versionId }: { versionId: string }) {
  const [result, setResult] = useState<CommandResult | null>(null)
  const actor = getActor(useDemoSelector(state => state.selectedActorId))
  const state = useDomainSelector(value => value)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const { submit } = useDemoActions()
  const org = getOrganization(actor.organizationId)
  const version = state.entities.versions[versionId]!
  const doc = documentMetadata(state, catalog, version.documentId)!
  const access = selectDocumentAccess(state, catalog, actor.id, versionId)
  const proof = selectAccessProof(state, catalog, actor.id, versionId)
  const credential = Object.values(state.entities.credentials).find(item => item.actorId === actor.id)
  const currentTime = scenarioTime(state)
  const credentialStatus = !credential ? 'Tanımlanmamış' : credential.revokedAt ? 'İptal edilmiş' : credential.validFrom > currentTime || credential.validUntil < currentTime ? 'Geçerlilik süresi dışında' : 'Aktif'
  const assessed = access.granted || result?.kind === 'denied'
  const formatDate = (value: string) => new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium' }).format(new Date(value))
  return <><PageHeading eyebrow="QUANTURA ID" title="Kimlik ve yetki" description="Gerekli yetkiyi, yalnız gereken bilgiyi paylaşarak doğrula." action={<StatusBadge status={access.granted ? 'active' : result?.kind === 'denied' ? 'error' : 'waiting'} label={access.granted ? 'Erişim yetkisi doğrulandı' : result?.kind === 'denied' ? 'Erişim reddedildi' : 'Yetki kontrolü bekliyor'} />} />
    <div className="identity-grid"><Card className="panel identity-card"><span className="identity-symbol"><Fingerprint size={48} strokeWidth={1} /></span><span className="section-label">AKTİF PROFİL</span><h2>{actor.name}</h2><p>{actor.role}</p><div className="identity-org"><Building2 size={17} />{org?.name ?? 'Kurum bağlantısı yok'}</div>
      <h3 className="credential-heading">Yetki belgesi</h3><dl className="detail-list"><div><dt>Yetkiyi veren</dt><dd>{credential ? getOrganization(credential.issuerOrgId)?.name ?? 'Tanınmayan kurum' : '—'}</dd></div><div><dt>Proje</dt><dd>{credential ? 'Proje K-17' : 'Yetki bulunmuyor'}</dd></div><div><dt>Geçerlilik</dt><dd>{credential ? formatDate(credential.validFrom) + ' – ' + formatDate(credential.validUntil) : '—'}</dd></div><div><dt>Durum</dt><dd>{credentialStatus}</dd></div><div><dt>Belge içeriği</dt><dd>{access.permission.ok ? 'Doğrulanmış erişimle açılır' : 'Bu profile kapalı'}</dd></div></dl>
      <p className="helper-text">Bu kart seçili profilin bilgisidir; aşağıdaki kanıt görünümü doğrulayıcıya açıklanan sonuçları gösterir.</p>
    </Card><div className="stack"><Card className="panel access-panel"><div className="panel-heading"><div><h2>Belge erişim isteği</h2><p>{doc.title} · {doc.code} · v{version.versionLabel}</p></div><ShieldCheck size={22} /></div>
      <ol className="access-checks">{credentialChecks(state, catalog, actor.id).map((check, index) => <li key={check.label}><span className={'step-token' + (assessed && check.passed ? ' is-complete' : '')}>{assessed && check.passed ? <Check size={15} /> : index + 1}</span><span>{check.label}</span><StatusBadge status={!assessed ? 'locked' : check.passed ? 'active' : 'error'} label={!assessed ? 'Bekliyor' : check.passed ? 'Uygun' : 'Sağlanmadı'} /></li>)}</ol>
      <Button disabled={!ready || access.granted} className="wide-button" onClick={() => setResult(submit({ kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' }))}>{access.granted ? 'Yetki doğrulandı' : 'Yetkiyi doğrula'}</Button><CommandFeedback result={result} />{!access.permission.ok && <AccessRecovery />}
      {access.granted && <Link to={routes.document(doc.id, versionId)} className="text-link access-document-link">Doğrulanan belgeyi aç →</Link>}
    </Card><Card className="panel proof-panel"><div className="panel-heading"><div><h2>Seçici bilgi paylaşımı</h2><p>ZK görünümü · Doğrulayıcının gördüğü sonuçlar</p></div><Eye size={21} /></div>
      <div className="claim-grid"><section><h3><Eye size={16} />Açıklanan sonuçlar</h3>{proof ? <ul><li>Proje {proof.project}: gerekli yetki sağlanıyor.</li><li>Yetki güncel ve iptal edilmemiş.</li><li>{proof.document} · v{proof.version} için {proof.purpose.toLocaleLowerCase('tr-TR')} isteğine bağlı.</li></ul> : <p>{result?.kind === 'denied' ? 'Erişim koşulları sağlanmadığı için başarılı kanıt sonucu yok.' : 'Erişim doğrulandığında bu isteğe ait sonuçlar burada görünür.'}</p>}</section><section><h3><EyeOff size={16} />Paylaşılmayan bilgiler</h3><ul><li>Diğer projelere ait yetkiler</li><li>İşlemle ilgisiz kişisel bilgiler</li><li>Yetki belgesinin tam içeriği</li></ul></section></div>
      <p className="helper-text">Bu görünüm erişim isteğinin sonucunu paylaşır. İşlemin sahibi, kurumların yetkili denetim kayıtlarında ayrıca izlenebilir.</p>
    </Card></div></div></>
}
