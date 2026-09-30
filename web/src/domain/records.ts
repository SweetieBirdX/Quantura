import type { Snapshot } from './schemas'

export function nextId(state: Snapshot, kind: string) {
  return state.session.runId + ':' + kind + ':' + state.session.nextIdSequence++
}
