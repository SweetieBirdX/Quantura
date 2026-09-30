import type { PropsWithChildren } from 'react'
import type { DemoRuntime } from './create-demo-runtime'
import { DemoContext } from './provider-context'

export function AppProvider({ runtime, children }: PropsWithChildren<{ runtime: DemoRuntime }>) {
  return <DemoContext.Provider value={runtime}>{children}</DemoContext.Provider>
}
