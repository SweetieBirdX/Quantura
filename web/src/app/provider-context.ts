import { createContext } from 'react'
import type { DemoRuntime } from './create-demo-runtime'

export const DemoContext = createContext<DemoRuntime | null>(null)
