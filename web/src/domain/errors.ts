export const errorMessages = {
  INVALID_COMMAND: 'İşlem bilgileri geçerli değil.',
  ACTOR_UNKNOWN: 'Profil bulunamadı.',
  CREDENTIAL_MISSING: 'Bu profilin proje yetkisi bulunmuyor.',
  ISSUER_UNKNOWN: 'Yetkiyi veren kurum tanınmıyor.',
  PROJECT_MISMATCH: 'Yetki bu proje için geçerli değil.',
  CREDENTIAL_EXPIRED: 'Yetkinin geçerlilik süresi uygun değil.',
  CREDENTIAL_REVOKED: 'Bu işlem için kullanılan yetki iptal edilmiş.',
  PERMISSION_DENIED: 'Bu profil bu işlemi gerçekleştiremez.',
  TARGET_UNKNOWN: 'İşlemin hedef kaydı bulunamadı.',
  STALE_VERSION: 'İşlem güncel belge sürümüne ait değil.',
  ACCESS_REQUIRED: 'Önce bu belge için erişim yetkinizi doğrulayın.',
  INTEGRITY_REQUIRED: 'Bu profil ve içerik için başarılı bütünlük kontrolü gerekiyor.',
  INTEGRITY_INVALID: 'Belge içeriği beklenen içerik özetiyle eşleşmiyor.',
  SIGNATURE_INVALID: 'Klasik ve PQ imzalarının ikisi de geçerli olmalı.',
  STATE_CONFLICT: 'İşlem mevcut süreç adımına uygun değil.',
  PRODUCTION_NOT_READY: 'Üretim için yürürlükteki onaylı şartname ve hazır iş emri gerekiyor.',
  QUANTITY_MISMATCH: 'Miktar, iş emrindeki 10 modülle eşleşmeli.',
  EVIDENCE_MISMATCH: 'Hazır belgenin proje, parti, alıcı veya şartname sürümü bu işlemle eşleşmiyor.',
  QUALITY_REQUIRED: 'Sevkiyat ve kabul için doğrulanmış, uygun kalite raporu gerekiyor.',
  RECEIPT_REQUIRED: 'Teslim kabulünden önce fiziksel teslim alma kaydı gerekiyor.',
  RESOURCE_BUSY: 'Bu kayıt üzerinde başka bir işlem devam ediyor.',
  NETWORK_UNAVAILABLE: 'Gerekli ağ bileşenlerinden biri yanıt vermiyor.',
  READ_ONLY: 'İlerleme başka sekmede yönetiliyor.',
  RECOVERY_REQUIRED: 'Kayıt yüklenemedi. Başlangıca dönüş seçeneğini kullanın.',
  NOT_READY: 'Çalışma alanı henüz hazır değil.',
} as const
export type DomainErrorCode = keyof typeof errorMessages
export type CommandResult =
  | { kind: 'applied'; eventIds: string[] }
  | { kind: 'queued'; transactionId: string }
  | { kind: 'existing'; transactionId: string | null; eventIds: string[] }
  | { kind: 'denied'; code: DomainErrorCode; eventId: string | null }
