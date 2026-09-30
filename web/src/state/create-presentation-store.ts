import { createStore } from 'zustand/vanilla'
import { actorIdSchema, scenarioIdSchema } from '@/domain/catalog-schema'
import type { ActorId, ScenarioId } from '@/domain/catalog-schema'

export type PresentationState = {
  selectedActorId: ActorId
  selectedScenario: ScenarioId
  textScale: 100 | 125 | 150 | 200
  reduceMotion: boolean
  setActor: (value: string) => void
  setScenario: (value: string) => void
  setTextScale: (value: number) => void
  setReduceMotion: (value: boolean) => void
  reset: () => void
}

const defaults = { selectedActorId: 'actor-engineer', selectedScenario: 'documents', textScale: 100, reduceMotion: false } as const

export function createPresentationStore() {
  return createStore<PresentationState>()(set => ({
    ...defaults,
    setTextScale: value => { if (value === 100 || value === 125 || value === 150 || value === 200) set({ textScale: value }) },
    setReduceMotion: value => set({ reduceMotion: value }),
    setActor: value => {
      const result = actorIdSchema.safeParse(value)
      if (result.success) set({ selectedActorId: result.data })
    },
    setScenario: value => {
      const result = scenarioIdSchema.safeParse(value)
      if (result.success) set({ selectedScenario: result.data })
    },
    reset: () => set(defaults),
  }))
}

export type PresentationStore = ReturnType<typeof createPresentationStore>
