import { createStore } from 'zustand/vanilla'
import { persist } from 'zustand/middleware'
import type { PersistStorage } from 'zustand/middleware'
import type { ActorId, Catalog } from '@/domain/catalog-schema'
import { SCHEMA_VERSION } from '@/domain/schemas'
import type { NodeId, Phase, Snapshot } from '@/domain/schemas'
import { advanceTransaction, resumeTransaction, submitCommand } from '@/domain/engine'
import type { CommandResult } from '@/domain/errors'
import { validateSnapshot } from '@/domain/validate-snapshot'

export type DomainState = {
  snapshot: Snapshot
  submit(actorId: ActorId, input: unknown): CommandResult
  advance(runId: string, transactionId: string, phase: Phase): void
  resume(transactionId: string): void
  setNetwork(node: NodeId, available: boolean): void
  replaceSnapshot(snapshot: Snapshot): void
}
export function createDomainStore(seed: Snapshot, catalog: Catalog, storage: PersistStorage<{ snapshot: Snapshot }>, canWrite: () => boolean) {
  return createStore<DomainState>()(persist((set, get) => ({
    snapshot: seed,
    submit: (actorId, input) => {
      if (!canWrite()) return { kind: 'denied', code: 'NOT_READY', eventId: null }
      const { snapshot, result } = submitCommand(get().snapshot, catalog, actorId, input)
      if (snapshot !== get().snapshot) set({ snapshot })
      return result
    },
    advance: (runId, txId, phase) => {
      if (!canWrite()) return
      const current = get().snapshot
      const snapshot = advanceTransaction(current, catalog, runId, txId, phase)
      if (snapshot !== current) set({ snapshot })
    },
    resume: txId => {
      if (!canWrite()) return
      const snapshot = resumeTransaction(get().snapshot, txId)
      if (snapshot !== get().snapshot) set({ snapshot })
    },
    setNetwork: (node, available) => {
      if (!canWrite() || get().snapshot.networkAvailability[node] === available) return
      set(state => ({ snapshot: { ...state.snapshot, networkAvailability: { ...state.snapshot.networkAvailability, [node]: available } } }))
    },
    replaceSnapshot: snapshot => { set({ snapshot }) },
  }), {
    name: 'quantura-demo:domain', version: SCHEMA_VERSION, storage, skipHydration: true,
    partialize: state => ({ snapshot: state.snapshot }),
    merge: (persisted, current) => {
      if (!persisted || typeof persisted !== 'object' || !('snapshot' in persisted)) return current
      const checked = validateSnapshot(persisted.snapshot, catalog)
      return checked.ok ? { ...current, snapshot: checked.snapshot } : current
    },
  }))
}
export type DomainStore = ReturnType<typeof createDomainStore>
