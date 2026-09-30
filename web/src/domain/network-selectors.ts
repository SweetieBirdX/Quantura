import { requiredNodes } from './engine'
import type { Snapshot, Transaction } from './schemas'

export const networkPhases = ['queued', 'validating', 'endorsed', 'ordered', 'committing', 'committed'] as const
export function networkProgress(state: Snapshot, tx: Transaction) {
  const required = requiredNodes(tx.command)
  const blocked = required.filter(id => !state.networkAvailability[id])
  const index = networkPhases.indexOf(tx.phase === 'waiting_network' || tx.phase === 'rejected' ? tx.checkpoint : tx.phase)
  const paused = tx.resumeRequired || tx.phase === 'waiting_network' || tx.phase === 'rejected'
  return { required, blocked, index, paused,
    moving: !paused && tx.phase !== 'committed',
    steps: networkPhases.map((phase, step) => ({ phase, status: step < index || tx.phase === 'committed' ? 'done' : step === index ? 'current' : 'pending' })),
  }
}
