import { Link } from 'react-router'
import { ArrowRight, ClipboardCheck } from 'lucide-react'
import { useDemoSelector, useDomainSelector } from '@/app/use-demo'
import { routes } from '@/app/routes'
import { catalog, getActor } from '@/data/catalog'
import { selectSupply } from '@/domain/supply-selectors'
import { evaluatePermission } from '@/domain/permissions'
import { selectPendingWork } from '@/domain/document-selectors'
import { phaseLabels } from '@/domain/labels'
import { Card } from '@/components/ui/card'

export function PendingWork() {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const task = selectPendingWork(state, catalog, actorId)
  const work = state.entities.workOrders['work-order-017']!
  const supply = selectSupply(state)
  const supplyTask = work.status !== 'awaiting_approval' && supply.step !== 'complete' && evaluatePermission(state, catalog, actorId, supply.owner === 'actor-reviewer' ? 'deliver' : 'produce').ok
  const taskLabels = { production: 'Üretimi tamamlayın.', quality: 'Hazır kalite raporunu doğrulayıp imzalayın.', ship: 'Teslim belgesini imzalayarak sevkiyatı başlatın.', receive: 'Fiziksel teslim almayı kaydedin.', accept: 'Teslimi inceleyip kabul veya ret kararı verin.', correct: 'Ret gerekçesine göre düzeltilmiş teslimi hazırlayın.', complete: 'Tamamlandı.' }
  return <Card className="panel pending-work"><div className="panel-heading"><div><h2>Bu profilin bekleyen işleri</h2><p>{getActor(actorId).name} · Proje K-17</p></div><ClipboardCheck size={20} /></div>
    {task ? <div className="pending-work-row"><div><strong>Teknik Şartname · v{task.version.versionLabel}</strong><p>{task.pending ? (task.pending.resumeRequired ? 'İşlem devam onayı bekliyor' : phaseLabels[task.pending.phase]) : task.action.kind === 'revise' ? 'Karar gerekçesine göre yeni şartname sürümünü hazırlayın.' : task.action.kind === 'submit' ? 'Belgeyi doğrulayın ve kurum onayına gönderin.' : task.action.kind === 'prime' ? 'Alt yüklenicinin belgesini inceleyip kurum kararını verin.' : 'Ana yüklenici onayı tamamlandı. Son teknik onay bekleniyor.'}</p></div><Link to={routes.document(task.version.documentId, task.version.id)} className="text-link">Belgeyi aç <ArrowRight size={16} /></Link></div>
      : supplyTask ? <div className="pending-work-row"><div><strong>PARTİ-017 · 10 sensör modülü</strong><p>{supply.pending ? supply.pending.resumeRequired ? 'İşlem devam onayı bekliyor' : phaseLabels[supply.pending.phase] : taskLabels[supply.step]}</p></div><Link to={routes.lot('lot-017')} className="text-link">Partiyi aç <ArrowRight size={16} /></Link></div>
      : <p className="helper-text">Bu profil için şu anda bekleyen bir işlem bulunmuyor. Projenin ilerlemesini aşağıdaki kayıtlardan takip edebilirsiniz.</p>}
  </Card>
}
