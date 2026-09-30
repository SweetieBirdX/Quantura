import type { PersistStorage } from 'zustand/middleware'
import type { Catalog } from '@/domain/catalog-schema'
import type { Snapshot } from '@/domain/schemas'
import { SCHEMA_VERSION } from '@/domain/schemas'
import { suspendPending } from '@/domain/engine'
import { decodeSnapshot } from './migrations'
import type { ReadOutcome } from './migrations'

export const STORAGE_KEY = 'quantura-demo:domain'
export type RawStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
export type StorageIssue = 'read_unavailable' | 'write_quota' | 'write_unavailable' | 'serialization'
export type PersistedState = { snapshot: Snapshot }

export function createValidatedStorage(raw: RawStorage | null, catalog: Catalog, onIssue: (issue: StorageIssue) => void) {
  let writable = false
  let healthy = raw !== null
  let outcome: ReadOutcome = 'empty'
  let lastWritten: string | null = null
  const storage: PersistStorage<PersistedState> = {
    getItem() {
      if (!raw) { outcome = 'unavailable'; onIssue('read_unavailable'); return null }
      try {
        const text = raw.getItem(STORAGE_KEY)
        lastWritten = text
        if (text === null) { outcome = 'empty'; return null }
        const result = decodeSnapshot(text, catalog)
        if (!result.ok) { outcome = result.reason; return null }
        outcome = 'loaded'
        return { state: { snapshot: suspendPending(result.snapshot) }, version: SCHEMA_VERSION }
      } catch { healthy = false; outcome = 'unavailable'; onIssue('read_unavailable'); return null }
    },
    setItem(_name, value) {
      if (!writable || !healthy || !raw) return
      let serialized: string
      try { serialized = JSON.stringify(value) }
      catch { healthy = false; onIssue('serialization'); return }
      if (serialized === lastWritten) return
      try { raw.setItem(STORAGE_KEY, serialized); lastWritten = serialized }
      catch (error) {
        healthy = false
        onIssue(error instanceof Error && error.name === 'QuotaExceededError' ? 'write_quota' : 'write_unavailable')
      }
    },
    removeItem() {
      // Reset writes a new valid seed. It never clears unrelated browser storage.
      if (writable && healthy && raw) {
        try { raw.removeItem(STORAGE_KEY); lastWritten = null }
        catch { healthy = false; onIssue('write_unavailable') }
      }
    },
  }
  return {
    storage,
    outcome: () => outcome,
    allowWrites: (allow: boolean) => { writable = allow },
    canPersist: () => healthy && raw !== null,
  }
}
