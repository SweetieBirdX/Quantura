import { useDemoSelector, useDomainSelector } from '@/app/use-demo'
import { catalog } from '@/data/catalog'
import { eligibleActors } from '@/domain/recovery-selectors'
import { Button } from '@/components/ui/button'

export function AccessRecovery() {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const setActor = useDemoSelector(value => value.setActor)
  const actor = catalog.actors.find(item => item.id === actorId)!
  const credential = Object.values(state.entities.credentials).find(item => item.actorId === actorId)
  const candidates = eligibleActors(state, catalog, 'read_document', actorId)
    .filter(item => !credential?.revokedAt || item.organizationId === actor.organizationId)
  return <div className="access-recovery"><p>{credential?.revokedAt
    ? 'Bu profilin yetkisi iptal edildi. Sonraki erişim ve iş işlemleri engellenir; önceki kayıtlar korunur.'
    : 'Belgeyi açmak için yetkili bir profil seçip o profilin erişimini doğrulayın.'}</p>
    {candidates.length ? <div className="recovery-actions">{candidates.map(item => <Button key={item.id} variant="outline" onClick={() => setActor(item.id)}>{item.name} profiline geç</Button>)}</div>
      : <p>Aynı kurumda kullanılabilir başka profil yok. Yeni gösterim için üst bölümdeki Demoyu sıfırla kullanılabilir.</p>}
  </div>
}
