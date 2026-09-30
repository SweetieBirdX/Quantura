import { useContext } from 'react'
import { useStore } from 'zustand'
import { DemoContext } from './provider-context'
import type { PresentationState } from '@/state/create-presentation-store'
import type { RuntimeStatus } from './create-demo-runtime'
import type { Snapshot, NodeId } from '@/domain/schemas'

function useRuntime() {
  const runtime = useContext(DemoContext)
  if (!runtime) throw new Error('QUANTURA uygulama bağlamı bulunamadı.')
  return runtime
}
export function useDemoSelector<T>(selector: (state: PresentationState) => T): T {
  return useStore(useRuntime().presentation, selector)
}
export function useDomainSelector<T>(selector: (state: Snapshot) => T): T {
  return useStore(useRuntime().domain, state => selector(state.snapshot))
}
export function useRuntimeStatus<T>(selector: (state: RuntimeStatus) => T): T {
  return useStore(useRuntime().status, selector)
}
export function useDemoActions() {
  const runtime = useRuntime()
  return {
    submit: (input: unknown) => runtime.submit(runtime.presentation.getState().selectedActorId, input),
    resume: (id: string) => runtime.domain.getState().resume(id),
    setNetwork: (id: NodeId, available: boolean) => runtime.domain.getState().setNetwork(id, available),
    reset: () => runtime.reset(),
    retry: () => runtime.initialize(),
  }
}
