import { catalogSchema } from '@/domain/catalog-schema'
import type { ActorId, ScenarioId } from '@/domain/catalog-schema'

export const catalog = catalogSchema.parse({
  project: { id: 'project-k17', code: 'K-17', title: 'Sensör Modülü Tedariki', quantity: 10, item: 'Sensör modülü' },
  organizations: [
    { id: 'org-authority', name: 'Proje Otoritesi', role: 'Proje yönetimi ve son onay', tier: '01' },
    { id: 'org-prime', name: 'Atlas Savunma', role: 'Ana yüklenici', tier: '02' },
    { id: 'org-subcontractor', name: 'Vektor Sistemler', role: 'Alt yüklenici', tier: '03' },
  ],
  actors: [
    { id: 'actor-engineer', name: 'Ece Yılmaz', initials: 'EY', role: 'Üretim mühendisi', organizationId: 'org-subcontractor', canPreview: true },
    { id: 'actor-engineer-backup', name: 'Can Aydın', initials: 'CA', role: 'Üretim mühendisi', organizationId: 'org-subcontractor', canPreview: true },
    { id: 'actor-reviewer', name: 'Mert Demir', initials: 'MD', role: 'Teknik ve kalite sorumlusu', organizationId: 'org-prime', canPreview: true },
    { id: 'actor-authority', name: 'Selin Kaya', initials: 'SK', role: 'Proje yetkilisi', organizationId: 'org-authority', canPreview: true },
    { id: 'actor-auditor', name: 'Deniz Aras', initials: 'DA', role: 'Denetçi', organizationId: 'org-authority', canPreview: false },
    { id: 'actor-outsider', name: 'Misafir profil', initials: 'MP', role: 'Yetkisiz personel', organizationId: null, canPreview: false },
  ],
  documents: [
    { id: 'doc-specification', code: 'K17-TS-001', title: 'Teknik Şartname', version: '1.0', category: 'Teknik doküman', status: 'awaiting_verification', ownerId: 'org-subcontractor' },
    { id: 'doc-contract', code: 'K17-SZ-001', title: 'Tedarik Sözleşmesi', version: '1.0', category: 'Sözleşme', status: 'active', ownerId: 'org-prime' },
  ],
})

export const scenarios: { id: ScenarioId; label: string; number: string; description: string }[] = [
  { id: 'documents', label: 'Belge ve Yetki', number: '01', description: 'Şartname, kimlik ve kurum onayları' },
  { id: 'supply', label: 'Tedarik Zinciri', number: '02', description: 'Üretim, kalite ve teslim kabulü' },
  { id: 'contract', label: 'Sözleşme', number: '03', description: 'Sözleşme koşulları ve otomatik tetikleme' },
]

export const projectStages = [
  { id: 'specification', label: 'Teknik şartname', detail: 'Doğrulama bekliyor', number: '01' },
  { id: 'approval', label: 'Kurum onayları', detail: 'Şartname bekleniyor', number: '02' },
  { id: 'production', label: 'Üretim ve kalite', detail: 'Teknik onay bekleniyor', number: '03' },
  { id: 'delivery', label: 'Teslim ve kabul', detail: 'Üretim bekleniyor', number: '04' },
  { id: 'payment', label: 'Sözleşme koşulları', detail: 'Teslim kabulü bekleniyor', number: '05' },
] as const

export function getActor(id: ActorId) {
  const actor = catalog.actors.find(item => item.id === id)
  if (!actor) throw new Error('Katalogda profil bulunamadı.')
  return actor
}

export function getOrganization(id: string | null) {
  return catalog.organizations.find(item => item.id === id)
}

export const specificationSections = [
  { heading: '01 · Amaç ve kapsam', body: 'Bu şartname, Proje K-17 kapsamında üretilecek 10 adet sensör modülünün teknik gereksinimlerini, kalite kontrolünü ve teslim kabul ölçütlerini tanımlar.' },
  { heading: '02 · Üretim ve izlenebilirlik', body: 'Her sensör modülü parti numarası ve ürün seri numarası ile ilişkilendirilir. Üretim kayıtlarında yürürlükteki onaylı şartname sürümü esas alınır.' },
  { heading: '03 · Kalite kontrolü', body: 'Görsel kontrol, bağlantı bütünlüğü ve işlevsel test sonuçları kalite raporunda kaydedilir. Sevkiyat öncesinde bütün birimlerin kabul ölçütlerini sağlaması gerekir.' },
  { heading: '04 · Teslim kabulü', body: 'Ana yüklenici; miktarı, parti bilgisini, kalite raporunu ve teslim belgesini birlikte inceler. Fiziksel teslim alma ve teknik kabul ayrı kayıtlarla tamamlanır.' },
]
