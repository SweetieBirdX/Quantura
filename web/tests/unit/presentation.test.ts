import { describe, expect, it, vi } from 'vitest'
import { createPresentationStore } from '@/state/create-presentation-store'
import { toggleFullscreen, type FullscreenHost } from '@/lib/fullscreen'

function fullscreenHost() {
  return {
    fullscreenEnabled: true as boolean, fullscreenElement: null as Element | null,
    documentElement: { requestFullscreen: vi.fn(async () => {}) },
    exitFullscreen: vi.fn(async () => {}),
  } satisfies FullscreenHost
}

describe('P7 sunum tercihleri', () => {
  it('büyütme ve hareket tercihi rol/senaryo değişiminde korunur; reset varsayılanı getirir', () => {
    const store = createPresentationStore()
    store.getState().setTextScale(200)
    store.getState().setReduceMotion(true)
    store.getState().setActor('actor-auditor')
    store.getState().setScenario('supply')
    expect(store.getState()).toMatchObject({ textScale: 200, reduceMotion: true, selectedActorId: 'actor-auditor', selectedScenario: 'supply' })
    for (const invalid of [0, -1, 101, 400, NaN, Infinity]) store.getState().setTextScale(invalid)
    expect(store.getState().textScale).toBe(200)
    store.getState().reset()
    expect(store.getState()).toMatchObject({ textScale: 100, reduceMotion: false, selectedActorId: 'actor-engineer', selectedScenario: 'documents' })
    expect(createPresentationStore().getState().textScale).toBe(100)
  })
})

describe('P7 tam ekran tarayıcı sözleşmesi', () => {
  it('destek yoksa istek göndermeden normal görünümü korur', async () => {
    const host = fullscreenHost()
    host.fullscreenEnabled = false
    expect(await toggleFullscreen(host)).toBe('unsupported')
    expect(host.documentElement.requestFullscreen).not.toHaveBeenCalled()
    expect(host.exitFullscreen).not.toHaveBeenCalled()
  })
  it('giriş izin hatasını yakalar; başarılı durum uydurmaz, yeniden deneme mümkündür', async () => {
    const host = fullscreenHost()
    host.documentElement.requestFullscreen.mockRejectedValueOnce(new Error('Permission denied'))
    expect(await toggleFullscreen(host)).toBe('failed')
    expect(host.fullscreenElement).toBeNull()
    expect(await toggleFullscreen(host)).toBeNull()
    expect(host.documentElement.requestFullscreen).toHaveBeenCalledTimes(2)
    expect(host.fullscreenElement).toBeNull()
  })
  it('çıkış hatası aktif tarayıcı durumunu değiştirmez', async () => {
    const host: FullscreenHost = { ...fullscreenHost(), fullscreenElement: {} as Element, exitFullscreen: vi.fn().mockRejectedValue(new Error('Exit failed')) }
    expect(await toggleFullscreen(host)).toBe('failed')
    expect(host.fullscreenElement).not.toBeNull()
    expect(host.documentElement.requestFullscreen).not.toHaveBeenCalled()
  })
  it('aktif görünümde çıkışı kullanır; Escape sonrası yeni istek giriş olur', async () => {
    const host = { ...fullscreenHost(), fullscreenElement: {} as Element | null }
    expect(await toggleFullscreen(host)).toBeNull()
    expect(host.exitFullscreen).toHaveBeenCalledOnce()
    host.fullscreenElement = null
    expect(await toggleFullscreen(host)).toBeNull()
    expect(host.documentElement.requestFullscreen).toHaveBeenCalledOnce()
  })
})
