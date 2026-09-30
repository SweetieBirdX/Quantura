import type { Snapshot } from './schemas'
import { isPending } from './engine'

export function selectSupply(state: Snapshot) {
  const work = state.entities.workOrders['work-order-017']!
  const lot = work.lotId ? state.entities.lots[work.lotId] : undefined
  const quality = lot?.qualityReportId ? state.entities.qualityReports[lot.qualityReportId] : undefined
  const deliveryId = lot?.deliveryIds.at(-1)
  const delivery = deliveryId ? state.entities.deliveries[deliveryId] : undefined
  const contract = state.entities.contracts['contract-k17']!
  const payment = contract.paymentRequestId ? state.entities.paymentRequests[contract.paymentRequestId] : undefined
  const pending = Object.values(state.transactions).find(tx => isPending(tx) && tx.resourceKeys.includes('work/' + work.id))
  const status = payment ? 'Teslim kabul edildi' : delivery?.status === 'accepted' ? 'Teslim kabul edildi' : delivery?.status === 'rejected' ? 'Teslim reddedildi' : delivery?.status === 'received' ? 'Teslim alındı · Kabul bekleniyor' : delivery?.status === 'shipped' ? 'Sevkiyatta' : delivery?.status === 'prepared' ? 'Düzeltilmiş teslim hazır' : quality?.result === 'passed' ? 'Sevkiyata hazır' : lot ? 'Üretildi · Kalite bekleniyor' : work.status === 'ready' ? 'İş emri üretime hazır' : 'Teknik onay bekleniyor'
  const step = !lot ? 'production' : quality?.result !== 'passed' ? 'quality' : !delivery || delivery.status === 'prepared' ? 'ship' : delivery.status === 'shipped' ? 'receive' : delivery.status === 'received' ? 'accept' : delivery.status === 'rejected' ? 'correct' : 'complete'
  const owner = step === 'receive' || step === 'accept' ? 'actor-reviewer' : 'actor-engineer'
  return { work, lot, quality, delivery, contract, payment, pending, status, step, owner } as const
}
export function contractConditions(state: Snapshot) {
  const { work, lot, quality, delivery, contract } = selectSupply(state)
  const received = delivery && ['received', 'accepted'].includes(delivery.status) && !!delivery.receiptId && !!state.entities.deliveryReceipts[delivery.receiptId]
  return [
    { key: 'quantity', title: '10 adet teslim edildi', complete: !!received && delivery.deliveredQuantity === contract.requiredQuantity && delivery.recipientOrgId === contract.requiredRecipientOrgId && lot?.workOrderId === work.id, detail: received ? delivery.deliveredQuantity + ' / ' + contract.requiredQuantity + ' sensör modülü' : 'Fiziksel teslim alma kaydı bekleniyor', versionId: delivery?.documentVersionId ?? null, deliveryId: delivery?.id ?? null },
    { key: 'quality', title: 'Kalite kontrolü geçti', complete: quality?.result === 'passed', detail: quality ? quality.result === 'passed' ? 'İmzalı kalite raporu uygun' : 'Kalite raporu uygun değil' : 'Kalite raporu bekleniyor', versionId: quality?.documentVersionId ?? null, deliveryId: null },
    { key: 'acceptance', title: 'Ana yüklenici teslimi kabul etti', complete: delivery?.status === 'accepted' && !!delivery.decisionId && state.entities.deliveryDecisions[delivery.decisionId]?.decision === 'accepted', detail: delivery?.status === 'rejected' ? 'Teslim reddedildi; yeni teslim denemesi gerekiyor' : delivery?.status === 'accepted' ? 'İmzalı kabul ortak kayıtta' : 'İmzalı teslim kabulü bekleniyor', versionId: null, deliveryId: delivery?.id ?? null },
  ]
}
