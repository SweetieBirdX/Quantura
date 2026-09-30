import { describe, expect, it } from 'vitest'
import { createStorageLease } from '@/infrastructure/storage/storage-lease'

describe('Web Locks sahipliği', () => {
  it('kilit yaşam boyu tutulur, ikinci sekme yazamaz, bırakınca devralabilir', async () => {
    let owner = false
    const locks = { request: async (_name: string, _options: LockOptions, callback: LockGrantedCallback<unknown>) => {
      if (owner) return callback(null)
      owner = true
      try { return await callback({ name: 'quantura-demo:writer', mode: 'exclusive' }) }
      finally { owner = false }
    } } as LockManager
    const first = createStorageLease(locks); const second = createStorageLease(locks)
    expect(await first.acquire()).toBe('writer')
    expect(await first.acquire()).toBe('writer')
    expect(await second.acquire()).toBe('readonly')
    first.release()
    await Promise.resolve(); await Promise.resolve()
    expect(await second.acquire()).toBe('writer')
    second.release()
  })
  it('dispose sonrası gelen gecikmiş kilit yazma sahipliği açmaz', async () => {
    let callback!: LockGrantedCallback<unknown>
    const locks = { request: (_name: string, _options: LockOptions, cb: LockGrantedCallback<unknown>) => {
      callback = cb
      return Promise.resolve()
    } } as LockManager
    const lease = createStorageLease(locks)
    const acquiring = lease.acquire()
    lease.release()
    await callback({ name: 'quantura-demo:writer', mode: 'exclusive' })
    expect(await acquiring).toBe('readonly')
  })
  it('eksik veya reddedilen Web Locks bellek oturumu açar', async () => {
    expect(await createStorageLease(undefined).acquire()).toBe('memory')
    const locks = { request: () => Promise.reject(new Error('denied')) } as unknown as LockManager
    expect(await createStorageLease(locks).acquire()).toBe('memory')
  })
})
