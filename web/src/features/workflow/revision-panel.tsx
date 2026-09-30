import { useState } from 'react'
import { Link } from 'react-router'
import { useDemoActions, useDemoSelector, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { catalog, getActor } from '@/data/catalog'
import { evaluatePermission } from '@/domain/permissions'
import { eligibleActors, revisionContext } from '@/domain/recovery-selectors'
import { phaseLabels, reviewLabels } from '@/domain/labels'
import type { CommandResult } from '@/domain/errors'
import { routes } from '@/app/routes'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CommandFeedback } from '@/components/shared/command-feedback'

export function VersionHistory({ documentId, selectedId }: { documentId: string; selectedId: string }) {
  const state = useDomainSelector(value => value)
  const document = state.entities.documents[documentId]!
  if (document.versionIds.length < 2) return null
  return <nav className="version-history" aria-label="Belge sürümleri"><span>Sürüm geçmişi</span>{document.versionIds.map(id => {
    const version = state.entities.versions[id]!
    return <Link key={id} to={routes.document(documentId, id)} aria-current={id === selectedId ? 'page' : undefined}>
      v{version.versionLabel} · {reviewLabels[version.reviewStatus]}{id === document.candidateVersionId ? ' · Güncel' : ''}
    </Link>
  })}</nav>
}

export function RevisionPanel({ versionId }: { versionId: string }) {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const setActor = useDemoSelector(value => value.setActor)
  const ready = useRuntimeStatus(value => value.phase === 'ready')
  const { submit } = useDemoActions()
  const [result, setResult] = useState<CommandResult | null>(null)
  const context = revisionContext(state, versionId)
  if (!context || !['revision_requested', 'rejected'].includes(context.version.reviewStatus)) return null
  const { version, document, decision, pending, canCreate, nextLabel } = context
  const current = document.candidateVersionId === versionId
  const permitted = evaluatePermission(state, catalog, actorId, 'create_revision').ok
  const alternate = eligibleActors(state, catalog, 'create_revision', actorId)[0]
  return <Card className="panel recovery-panel"><span className="section-label">KURUM KARARI / v{version.versionLabel}</span>
    <h2>{version.reviewStatus === 'rejected' ? 'Bu sürüm reddedildi' : 'Revizyon istendi'}</h2>
    {decision && <><p>{getActor(decision.actorId).name} · {decision.stage === 'prime' ? 'Ana yüklenici' : 'Proje otoritesi'}</p><blockquote>{decision.reason}</blockquote></>}
    <p>Bu sürümle onay akışı ilerlemez. Önceki içerik, imzalar ve kurum kararları geçmişte korunur.</p>
    {!current ? <Link className="text-link" to={routes.document(document.id)}>Güncel sürümü aç →</Link>
      : pending ? <p role="status">{pending.resumeRequired ? 'Yeni sürüm işlemi devam onayı bekliyor.' : phaseLabels[pending.phase] + ' · Karar kesinleşince yeni sürüm açılabilir.'}</p>
      : <><p>Hazır düzeltme içeriği v{nextLabel} olarak oluşturulur. Yeni sürüm için erişim, bütünlük, imza ve iki kurum onayı yeniden gerekir.</p>
        {permitted ? <Button disabled={!ready || !canCreate} onClick={() => setResult(submit({ kind: 'CREATE_REVISION', documentId: document.id, previousVersionId: versionId }))}>Yeni sürümü oluştur · v{nextLabel}</Button>
          : alternate ? <><p>Yeni sürümü alt yüklenicinin yetkili profili hazırlayabilir.</p><Button variant="outline" onClick={() => setActor(alternate.id)}>{alternate.name} ile revizyonu hazırla</Button></>
            : <p>Bu işlem için kullanılabilir alt yüklenici yetkisi bulunmuyor. Yeni gösterim için üst bölümdeki Demoyu sıfırla kullanılabilir.</p>}</>}
    <CommandFeedback result={result} />
  </Card>
}
