import { describe, expect, it } from 'vitest'
import { catalog } from '@/data/catalog'
import { catalogSchema } from '@/domain/catalog-schema'
import { createPresentationStore } from '@/state/create-presentation-store'

describe('P1 katalog bütünlüğü', () => {
  it('hazır dosyalar ve kurum bağlantıları geçerlidir', () => {
    expect(catalogSchema.safeParse(catalog).success).toBe(true)
    expect(catalog.documents).toHaveLength(2)
    expect(catalog.project.quantity).toBe(10)
  })
  it('tanımsız kuruma bağlı belgeyi kabul etmez', () => {
    const invalid = { ...catalog, documents: catalog.documents.map(doc => ({ ...doc, ownerId: 'unknown' })) }
    expect(catalogSchema.safeParse(invalid).success).toBe(false)
  })
})

describe('Sunum seçimi', () => {
  it('senaryo değişiminde aktif profili korur, geçersiz kimliği yoksayar', () => {
    const store = createPresentationStore()
    store.getState().setActor('actor-auditor')
    store.getState().setScenario('supply')
    store.getState().setActor('unknown')
    expect(store.getState().selectedActorId).toBe('actor-auditor')
    expect(store.getState().selectedScenario).toBe('supply')
    store.getState().reset()
    expect(store.getState().selectedActorId).toBe('actor-engineer')
    expect(store.getState().selectedScenario).toBe('documents')
  })
})
