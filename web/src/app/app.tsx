import { AppRouter } from './router'
import { useRuntimeStatus } from './use-demo'
import { RecoveryScreen } from '@/components/shared/session-controls'

export function App() {
  const phase = useRuntimeStatus(state => state.phase)
  if (phase === 'loading') return <main className="empty-state" role="status">Kayıtlı çalışma alanı açılıyor…</main>
  if (phase === 'recovery') return <RecoveryScreen />
  return <AppRouter />
}
