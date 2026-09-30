import { legacySnapshot } from '../helpers/legacy'
import { describe, expect, it } from 'vitest'
import { catalog } from '@/data/catalog'
import { validateSnapshot } from '@/domain/validate-snapshot'
import { advanceTransaction, resumeTransaction } from '@/domain/engine'
import { decodeSnapshot } from '@/infrastructure/storage/migrations'
import { SCHEMA_VERSION } from '@/domain/schemas'
import { seed, approved, apply, run, finish, produced, qualityPassed, shipped, received, production, quality, ship, receive, accept, firstDelivery } from '../helpers/scenario'

describe('P4 tedarik ve ödeme', () => {
  it('T02/T12 ana akışta teslim alma tetikleme oluşturmaz; kabul tek atomik tetikleme kaydı oluşturur', () => {
    let state = approved()
    for (const command of [production, quality, ship, receive, accept]) {
      const actor = command.kind === 'RECEIVE_DELIVERY' || command.kind === 'ACCEPT_DELIVERY' ? 'actor-reviewer' : 'actor-engineer'
      const before = state
      state = apply(state, command, actor).snapshot
      expect(state.entities.workOrders).toEqual(before.entities.workOrders)
      expect(validateSnapshot(state, catalog)).toMatchObject({ ok: true })
      state = finish(state)
      expect(validateSnapshot(state, catalog)).toMatchObject({ ok: true })
      if (command.kind !== 'ACCEPT_DELIVERY') expect(Object.keys(state.entities.paymentRequests)).toHaveLength(0)
    }
    expect(state.entities.workOrders['work-order-017']!.status).toBe('completed')
    expect(state.blockIds).toHaveLength(8)
    const payment = Object.values(state.entities.paymentRequests)[0]!
    expect(payment.status).toBe('triggered')
    expect(state.entities.deliveryDecisions[payment.acceptanceDecisionId]?.decision).toBe('accepted')
    const block = state.blocks[state.blockIds.at(-1)!]!
    expect(block.committedEventIds.map(id => state.auditEvents[id]!.kind)).toEqual(['delivery_accepted', 'payment_requested'])
    expect(decodeSnapshot(JSON.stringify({ version: SCHEMA_VERSION, state: { snapshot: state } }), catalog)).toMatchObject({ ok: true, snapshot: state })
  })
  it('T11 onaysız üretim, eksik miktar, yanlış rol ve kalitesiz sevkiyat engellenir', () => {
    expect(apply(seed(), production).result).toMatchObject({ code: 'PRODUCTION_NOT_READY' })
    expect(apply(approved(), { ...production, quantity: 9 }).result).toMatchObject({ code: 'QUANTITY_MISMATCH' })
    expect(apply(approved(), production, 'actor-reviewer').result).toMatchObject({ code: 'PERMISSION_DENIED' })
    expect(apply(produced(), ship).result).toMatchObject({ code: 'QUALITY_REQUIRED' })
    expect(apply(shipped(), accept, 'actor-reviewer').result).toMatchObject({ code: 'RECEIPT_REQUIRED' })
    expect(apply(shipped(), receive).result).toMatchObject({ code: 'PERMISSION_DENIED' })
  })
  it('T11 geçerli imzalı ama uygun olmayan rapor sevkiyatı açmaz; yeni uygun rapor gerekir', () => {
    let state = run(produced(), { ...quality, templateId: 'quality-failed' })
    expect(apply(state, ship).result).toMatchObject({ code: 'QUALITY_REQUIRED' })
    state = run(state, quality)
    expect(Object.values(state.entities.qualityReports)).toHaveLength(2)
    expect(validateSnapshot(state, catalog).ok).toBe(true)
    expect(apply(state, ship).result.kind).toBe('queued')
  })
  it.each(['quality-tampered', 'quality-wrong-lot', 'quality-wrong-version'])('T34 hatalı kalite dayanağı %s kayda girmez', templateId => {
    const state = produced(); const result = apply(state, { ...quality, templateId })
    expect(result.result.kind).toBe('denied')
    expect(result.snapshot.entities.qualityReports).toEqual({})
    expect(result.snapshot.blockIds).toEqual(state.blockIds)
  })
  it.each(['delivery-wrong-recipient', 'delivery-wrong-quantity', 'delivery-wrong-project'])('T34 hatalı teslim dayanağı %s sevk edilmez', deliveryTemplateId => {
    const result = apply(qualityPassed(), { ...ship, deliveryTemplateId })
    expect(result.result.kind).toBe('denied')
    expect(result.snapshot.entities.deliveries).toEqual({})
  })
  it.each(['missing_ecdsa', 'invalid_ecdsa', 'missing_pq', 'invalid_pq'] as const)('kalite ve kabulde %s engellenir', signatureFixture => {
    expect(apply(produced(), { ...quality, signatureFixture }).result).toMatchObject({ code: 'SIGNATURE_INVALID' })
    expect(apply(received(), { ...accept, signatureFixture }, 'actor-reviewer').result).toMatchObject({ code: 'SIGNATURE_INVALID' })
  })
  it('T13 ret geçmişi korunur; düzeltilmiş teslim sırayla ilerler ve miktar iki kez sayılmaz', () => {
    let state = run(received(), { kind: 'REJECT_DELIVERY', deliveryId: firstDelivery, reason: 'Teslim ambalajı hasarlı.', signatureFixture: 'valid' }, 'actor-reviewer')
    expect(Object.values(state.entities.paymentRequests)).toHaveLength(0)
    expect(apply(state, ship).snapshot).toBe(state)
    state = run(state, { kind: 'PREPARE_CORRECTED_DELIVERY', rejectedDeliveryId: firstDelivery, correctedTemplateId: 'delivery-corrected' })
    const id = state.entities.lots['lot-017']!.deliveryIds.at(-1)!
    expect(apply(state, { ...accept, deliveryId: id }, 'actor-reviewer').result.kind).toBe('denied')
    state = run(state, { ...ship, deliveryId: id, deliveryTemplateId: 'delivery-corrected' })
    state = run(state, { ...receive, deliveryId: id }, 'actor-reviewer')
    state = run(state, { ...accept, deliveryId: id }, 'actor-reviewer')
    expect(state.entities.deliveries[firstDelivery]!.status).toBe('rejected')
    expect(state.entities.deliveries[id]).toMatchObject({ status: 'accepted', previousDeliveryId: firstDelivery, deliveredQuantity: 10 })
    expect(Object.values(state.entities.paymentRequests)).toHaveLength(1)
    expect(validateSnapshot(state, catalog)).toMatchObject({ ok: true })
  })
  it('T14 çift kabul ve çatışan ret yalnız tek karar/tetikleme oluşturur', () => {
    const pending = apply(received(), accept, 'actor-reviewer').snapshot
    expect(apply(pending, accept, 'actor-reviewer').snapshot).toBe(pending)
    expect(apply(pending, { kind: 'REJECT_DELIVERY', deliveryId: firstDelivery, reason: 'Kontrol gerekiyor.', signatureFixture: 'valid' }, 'actor-reviewer').result).toMatchObject({ code: 'RESOURCE_BUSY' })
    const done = finish(pending)
    expect(apply(done, accept, 'actor-reviewer').snapshot).toBe(done)
    expect(finish(done)).toBe(done)
    expect(Object.values(done.entities.deliveryDecisions)).toHaveLength(1)
    expect(Object.values(done.entities.paymentRequests)).toHaveLength(1)
  })
  it('T10 üretim, kalite ve teslim gerçekten onaylanan v1.1 sürümüne bağlıdır', () => {
    let state = approved(true)
    const id = state.entities.workOrders['work-order-017']!.approvedVersionId
    expect(state.entities.versions[id!]!.versionLabel).toBe('1.1')
    state = run(run(run(state, production), quality), ship)
    expect(state.entities.lots['lot-017']!.specificationVersionId).toBe(id)
    expect(validateSnapshot(state, catalog)).toMatchObject({ ok: true })
  })
  it('kesintide bekleyen kabul yetki iptal edilince ödeme oluşturmaz', () => {
    let state = apply(received(), accept, 'actor-reviewer').snapshot
    const id = state.transactionIds.at(-1)!
    state.networkAvailability['org-subcontractor'] = false
    state = advanceTransaction(state, catalog, state.session.runId, id, 'queued')
    expect(state.transactions[id]!.phase).toBe('waiting_network')
    state = run(state, { kind: 'REVOKE_CREDENTIAL', credentialId: 'credential-actor-reviewer', reason: 'Yetki sonlandırıldı.' }, 'actor-authority')
    state.networkAvailability['org-subcontractor'] = true
    state = finish(resumeTransaction(state, id), id)
    expect(state.transactions[id]!.phase).toBe('rejected')
    expect(Object.values(state.entities.paymentRequests)).toHaveLength(0)
    expect(validateSnapshot(state, catalog).ok).toBe(true)
  })
  it.each(['quantity', 'receipt', 'decision', 'signature', 'payment_link', 'version', 'project'] as const)('saklanan kayıtta bozuk %s bağı reddedilir', fault => {
    const state = run(received(), accept, 'actor-reviewer')
    const delivery = state.entities.deliveries[firstDelivery]!
    const payment = Object.values(state.entities.paymentRequests)[0]!
    if (fault === 'quantity') delivery.deliveredQuantity = 9
    if (fault === 'receipt') delivery.receiptId = null
    if (fault === 'decision') state.entities.deliveryDecisions[delivery.decisionId!]!.deliveryId = 'unknown'
    if (fault === 'signature') state.entities.signatures[state.entities.deliveryDecisions[delivery.decisionId!]!.signatureBundleId]!.versionId = 'version-spec-1-0'
    if (fault === 'payment_link') payment.lotId = 'unknown'
    if (fault === 'version') state.entities.lots['lot-017']!.specificationVersionId = 'version-contract-1-0'
    if (fault === 'project') state.entities.contracts['contract-k17']!.projectId = 'other'
    expect(validateSnapshot(state, catalog).ok).toBe(false)
  })
  it('v1 → v4 dönüşümü P3 onaylarını korur; uydurulmuş eski tedarik kaydını kabul etmez', () => {
    const state = approved()
    const raw = { version: 1, state: { snapshot: legacySnapshot(state, 1) } }
    expect(decodeSnapshot(JSON.stringify(raw), catalog)).toEqual({ ok: true, snapshot: state })
    raw.state.snapshot.entities.lots = produced().entities.lots
    expect(decodeSnapshot(JSON.stringify(raw), catalog)).toEqual({ ok: false, reason: 'corrupt' })
  })
})
