import { catalog } from '@/data/catalog'
import { createDemoRuntime } from './create-demo-runtime'
import { createStorageLease } from '@/infrastructure/storage/storage-lease'
import { browserScheduler } from '@/simulation/create-runner'
import type { RawStorage } from '@/infrastructure/storage/validated-storage'

export function bootstrap() {
  let storage: RawStorage | null = null
  try { storage = window.localStorage } catch { /* Runtime presents memory mode. */ }
  const runtime = createDemoRuntime({
    catalog, storage, lease: createStorageLease(navigator.locks), scheduler: browserScheduler,
    newRunId: () => crypto.randomUUID(), now: () => new Date().toISOString(),
  })
  const visibility = () => runtime.runner.setVisible(document.visibilityState === 'visible')
  const pagehide = () => {
    runtime.dispose()
    document.removeEventListener('visibilitychange', visibility)
    window.removeEventListener('pagehide', pagehide)
  }
  const restore = (event: PageTransitionEvent) => { if (event.persisted) window.location.reload() }
  document.addEventListener('visibilitychange', visibility)
  window.addEventListener('pagehide', pagehide)
  window.addEventListener('pageshow', restore)
  visibility()
  void runtime.initialize()
  if (import.meta.hot) import.meta.hot.dispose(() => {
    pagehide()
    window.removeEventListener('pageshow', restore)
  })
  return runtime
}
