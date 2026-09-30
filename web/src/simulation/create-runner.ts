import type { DomainStore } from '@/state/create-domain-store'
import { isPending } from '@/domain/engine'

export interface Scheduler {
  schedule(callback: () => void, delay: number): unknown
  cancel(handle: unknown): void
}
export const browserScheduler: Scheduler = {
  schedule: (callback, delay) => globalThis.setTimeout(callback, delay),
  cancel: handle => globalThis.clearTimeout(handle as ReturnType<typeof setTimeout>),
}
export function createRunner(store: DomainStore, scheduler: Scheduler, delay = 650) {
  const jobs = new Map<string, { key: string; handle: unknown }>()
  let unsubscribe: (() => void) | null = null
  let visible = true
  let active = false
  const clear = () => { for (const job of jobs.values()) scheduler.cancel(job.handle); jobs.clear() }
  function sync() {
    if (!active || !visible) { clear(); return }
    const state = store.getState().snapshot
    const eligible = Object.values(state.transactions).filter(tx => isPending(tx) && !tx.resumeRequired && tx.phase !== 'waiting_network')
    for (const [id, job] of jobs) {
      const tx = eligible.find(item => item.id === id)
      if (!tx || job.key !== state.session.runId + '/' + tx.phase) { scheduler.cancel(job.handle); jobs.delete(id) }
    }
    for (const tx of eligible) {
      if (jobs.has(tx.id)) continue
      const runId = state.session.runId
      const phase = tx.phase
      const job = { key: runId + '/' + phase, handle: null as unknown }
      jobs.set(tx.id, job)
      job.handle = scheduler.schedule(() => {
        if (!active || !visible || jobs.get(tx.id) !== job) return
        jobs.delete(tx.id)
        store.getState().advance(runId, tx.id, phase)
        sync()
      }, delay)
    }
  }
  return {
    start() { if (active) return; active = true; unsubscribe = store.subscribe(sync); sync() },
    stop() { active = false; unsubscribe?.(); unsubscribe = null; clear() },
    setVisible(value: boolean) { visible = value; sync() },
    pendingTimers: () => jobs.size,
  }
}
