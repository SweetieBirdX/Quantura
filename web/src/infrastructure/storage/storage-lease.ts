export type LeaseResult = 'writer' | 'readonly' | 'memory'
export interface StorageLease { acquire(): Promise<LeaseResult>; release(): void }

export function createStorageLease(locks: LockManager | undefined): StorageLease {
  let releaseLock: (() => void) | null = null
  let held = false
  let generation = 0
  return {
    acquire() {
      if (!locks) return Promise.resolve('memory')
      if (held) return Promise.resolve('writer')
      const token = ++generation
      return new Promise<LeaseResult>(resolve => {
        void locks.request('quantura-demo:writer', { mode: 'exclusive', ifAvailable: true }, async lock => {
          if (token !== generation) { resolve('readonly'); return }
          if (!lock) { resolve('readonly'); return }
          held = true
          const lifetime = new Promise<void>(release => { releaseLock = release })
          resolve('writer')
          await lifetime
        }).catch(() => { if (token === generation) resolve('memory'); else resolve('readonly') })
      })
    },
    release() { generation++; held = false; releaseLock?.(); releaseLock = null },
  }
}
