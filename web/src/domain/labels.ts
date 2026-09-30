import type { CommandKind, Phase, Snapshot } from './schemas'

export const phaseLabels: Record<Phase, string> = {
  queued: 'Kuyrukta', validating: 'Kontrol ediliyor', endorsed: 'Kurum düğümleri onayladı',
  ordered: 'Sıralandı', committing: 'Kayda hazırlanıyor', committed: 'Kaydedildi',
  waiting_network: 'Bağlantı bekleniyor', rejected: 'İşlem reddedildi',
}
export const commandLabels: Record<CommandKind, string> = {
  VERIFY_ACCESS: 'Yetki kontrolü', VERIFY_INTEGRITY: 'Bütünlük kontrolü', SUBMIT_SPECIFICATION: 'Şartname gönderimi',
  APPROVE_SPECIFICATION: 'Kurum onayı', REQUEST_REVISION: 'Revizyon talebi', REJECT_SPECIFICATION: 'Şartname reddi',
  CREATE_REVISION: 'Yeni sürüm', REVOKE_CREDENTIAL: 'Yetki iptali',
  COMPLETE_PRODUCTION: 'Üretim tamamlandı', ATTACH_QUALITY_REPORT: 'Kalite raporu', SHIP_DELIVERY: 'Sevkiyat',
  RECEIVE_DELIVERY: 'Fiziksel teslim alma', ACCEPT_DELIVERY: 'Teslim kabulü', REJECT_DELIVERY: 'Teslim reddi', PREPARE_CORRECTED_DELIVERY: 'Düzeltilmiş teslim hazırlığı',
}
export const reviewLabels: Record<Snapshot['entities']['versions'][string]['reviewStatus'], string> = {
  draft: 'Doğrulama bekliyor', awaiting_prime: 'Ana yüklenici onayı bekliyor', awaiting_authority: 'Otorite onayı bekliyor',
  approved: 'Onaylandı', revision_requested: 'Revizyon istendi', rejected: 'Reddedildi', superseded: 'Önceki sürüm',
}
export const eventLabels: Record<string, string> = {
  access_granted: 'Erişim yetkisi doğrulandı', access_denied: 'Erişim reddedildi', integrity_passed: 'Belge bütünlüğü doğrulandı',
  integrity_failed: 'Belge bütünlüğü eşleşmedi', signature_failed: 'İmza kontrolü başarısız', command_denied: 'İşlem koşulları sağlanmadı',
  specification_submitted: 'Şartname onaya gönderildi', prime_approved: 'Ana yüklenici onayladı', authority_approved: 'Proje otoritesi onayladı',
  revision_requested: 'Revizyon istendi', specification_rejected: 'Şartname reddedildi', revision_created: 'Yeni sürüm oluşturuldu',
  credential_revoked: 'Yetki iptali kaydedildi', transaction_rejected: 'Ağ işlemi reddedildi',
  production_completed: 'Üretim kaydedildi', quality_attached: 'Kalite raporu kaydedildi', delivery_shipped: 'Sevkiyat başladı',
  delivery_received: 'Fiziksel teslim alındı', delivery_accepted: 'Teslim kabul edildi', delivery_rejected: 'Teslim reddedildi',
  delivery_corrected: 'Düzeltilmiş teslim hazırlandı', payment_requested: 'Ödeme tetikleme kaydı oluşturuldu',
}
