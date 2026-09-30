import { createStore } from 'zustand/vanilla'
import type { Catalog, ActorId } from '@/domain/catalog-schema'
import type { CommandResult } from '@/domain/errors'
import { createInitialState } from '@/data/create-initial-state'
import { createDomainStore } from '@/state/create-domain-store'
import { createPresentationStore } from '@/state/create-presentation-store'
import { createRunner } from '@/simulation/create-runner'
import type { Scheduler } from '@/simulation/create-runner'
import { createValidatedStorage } from '@/infrastructure/storage/validated-storage'
import type { RawStorage, StorageIssue } from '@/infrastructure/storage/validated-storage'
import type { StorageLease, LeaseResult } from '@/infrastructure/storage/storage-lease'

export type RuntimeStatus = {
  phase: 'loading' | 'ready' | 'recovery' | 'readonly'
  storage: 'saved' | 'memory' | 'readonly'
  issue: StorageIssue | 'corrupt' | 'unsupported' | 'locks_unavailable' | null
  lastResult: CommandResult | null
}
export function createDemoRuntime(deps: { catalog: Catalog; storage: RawStorage | null; lease: StorageLease; scheduler: Scheduler; newRunId(): string; now(): string }) {
  let disposed = false
  let writable = false
  let leaseMode: LeaseResult = 'readonly'
  let generation = 0
  let initializing: Promise<void> | null = null
  const status = createStore<RuntimeStatus>()(() => ({ phase: 'loading', storage: 'memory', issue: null, lastResult: null }))
  const adapter = createValidatedStorage(deps.storage, deps.catalog, issue => status.setState({ storage: 'memory', issue }))
  const seed = () => createInitialState(deps.newRunId(), deps.now())
  const domain = createDomainStore(seed(), deps.catalog, adapter.storage, () => writable && !disposed)
  const presentation = createPresentationStore()
  const runner = createRunner(domain, deps.scheduler)
  async function load() {
    const token = ++generation
    writable = false
    runner.stop()
    adapter.allowWrites(false)
    status.setState({ phase: 'loading', lastResult: null })
    const mode = await deps.lease.acquire()
    if (disposed || token !== generation) return
    leaseMode = mode
    // A takeover always reads storage again before opening the write gate.
    domain.getState().replaceSnapshot(seed())
    await domain.persist.rehydrate()
    if (disposed || token !== generation) return
    const outcome = adapter.outcome()
    if (outcome === 'corrupt' || outcome === 'unsupported') {
      status.setState({ phase: 'recovery', issue: outcome, storage: mode === 'readonly' ? 'readonly' : 'memory' })
      return
    }
    if (mode === 'readonly') {
      status.setState({ phase: 'readonly', storage: 'readonly', issue: null })
      return
    }
    writable = true
    const persistent = mode === 'writer' && adapter.canPersist()
    adapter.allowWrites(persistent)
    status.setState({ phase: 'ready', storage: persistent ? 'saved' : 'memory',
      issue: persistent ? null : mode === 'memory' ? 'locks_unavailable' : status.getState().issue })
    domain.getState().replaceSnapshot(domain.getState().snapshot)
    runner.start()
  }
  return {
    domain, presentation, status, runner,
    initialize() {
      if (disposed) return Promise.resolve()
      if (!initializing) initializing = load().finally(() => { initializing = null })
      return initializing
    },
    submit(actorId: ActorId, input: unknown) {
      const result: CommandResult = !writable ? { kind: 'denied', code: status.getState().phase === 'readonly' ? 'READ_ONLY' : 'RECOVERY_REQUIRED', eventId: null } : domain.getState().submit(actorId, input)
      status.setState({ lastResult: result })
      return result
    },
    reset() {
      if (disposed || leaseMode === 'readonly' || status.getState().phase === 'loading') return false
      writable = false
      runner.stop()
      adapter.allowWrites(leaseMode === 'writer' && adapter.canPersist())
      domain.getState().replaceSnapshot(seed())
      presentation.getState().reset()
      status.setState({ phase: 'ready', storage: leaseMode === 'writer' && adapter.canPersist() ? 'saved' : 'memory', issue: adapter.canPersist() ? null : status.getState().issue, lastResult: null })
      writable = true
      runner.start()
      return true
    },
    dispose() {
      disposed = true
      generation++
      writable = false
      runner.stop()
      adapter.allowWrites(false)
      deps.lease.release()
    },
  }
}
export type DemoRuntime = ReturnType<typeof createDemoRuntime>
