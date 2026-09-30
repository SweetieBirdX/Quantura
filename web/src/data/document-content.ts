import { evidenceTemplate } from '@/domain/evidence'
import type { Snapshot } from '@/domain/schemas'
import { specificationSections } from './catalog'
import type { DocumentVersion } from '@/domain/document-selectors'
import type { Variant } from '@/domain/schemas'

const contractSections = [
  { heading: '01 · Sözleşmenin konusu', body: 'Proje K-17 kapsamında 10 adet sensör modülünün onaylı teknik şartnameye göre üretimi, kalite kontrolü ve teslimi.' },
  { heading: '02 · Taraflar', body: 'Ana yüklenici Atlas Savunma ve alt yüklenici Vektor Sistemler. Proje Otoritesi teknik onay sürecinde yer alır.' },
  { heading: '03 · Sözleşme koşulları ve otomatik tetikleme', body: '10 adet teslim, başarılı kalite kontrolü ve ana yüklenicinin imzalı kabulü sağlandığında ödeme tetikleme kaydı otomatik oluşturulur. Tetikleme kaydı, kabul işlemi ve sözleşmeyle ilişkilendirilir.' },
]
export function documentContent(version: DocumentVersion, variant: Variant, state?: Snapshot) {
  const evidence = evidenceTemplate(version.templateId)
  if (evidence) {
    const lot = state?.entities.lots[evidence.lotId]
    const specification = lot && state?.entities.versions[lot.specificationVersionId]
    return { quantity: evidence.quantity, sections: [
      { heading: '01 · Kayıt kapsamı', body: 'Proje K-17 · PARTİ-017 · ' + evidence.quantity + ' sensör modülü. Üretici: Vektor Sistemler. Alıcı: Atlas Savunma.' },
      { heading: '02 · Üretim dayanağı', body: 'Teknik Şartname v' + (specification?.versionLabel ?? '—') + '. Bu kayıt, partinin üretiminde kullanılan onaylı sürüme bağlıdır.' },
      { heading: evidence.kind === 'quality' ? '03 · Kontrol sonucu' : '03 · Sevkiyat ve kabul', body: evidence.kind === 'quality' ? evidence.result === 'passed' ? '10 modülün görsel kontrolü, bağlantı bütünlüğü ve işlev testleri uygundur. Kabul ölçütleri sağlanmıştır.' : 'İşlev testi kabul ölçütünü sağlamamıştır. Parti sevkiyata uygun değildir; yeni kalite raporu gerekir.' : '10 modül Atlas Savunma teslim noktasına gönderilir. Fiziksel teslim alma ve teknik kabul ayrı kurum kayıtlarıyla tamamlanır.' },
    ] }
  }
  if (version.templateId === 'template-contract') return { sections: contractSections, quantity: 10 }
  if (version.templateId !== 'template-spec-original' && version.templateId !== 'template-spec-revised') return null
  const sections = specificationSections.map(section => ({ ...section }))
  if (version.templateId === 'template-spec-revised') sections[2] = { heading: '03 · Kalite kontrolü', body: 'Her modülün görsel kontrolü, bağlantı bütünlüğü ve işlevsel test sonucu ayrı kaydedilir. On birinci ölçüm noktası kalite raporunda ayrıca gösterilir.' }
  if (variant === 'tampered') sections[0] = { heading: '01 · Amaç ve kapsam', body: 'Bu şartname, Proje K-17 kapsamında üretilecek 12 adet sensör modülünün teknik gereksinimlerini, kalite kontrolünü ve teslim kabul ölçütlerini tanımlar.' }
  return { sections, quantity: variant === 'tampered' ? 12 : 10 }
}
// Prepared display fingerprints. No hashing or cryptographic operation runs here.
export function digestDisplay(reference: string) {
  if (reference.endsWith('-changed')) return '73bc 09a2 5e10 c7f4 982a 0d36 a2b1 d1a4'
  if (reference.startsWith('digest-contract')) return 'a45e 8bd0 7f12 6c93 11d7 e20a 938f c452'
  if (reference.startsWith('digest-spec-revised')) return 'b259 730c 19af 5d83 6701 4a22 c8de 09f1'
  if (reference.startsWith('digest-spec-original')) return '8d41 2b6f a3c9 57e0 d194 6f2a 83c0 a62b'
  if (reference.startsWith('digest-version-evidence-')) {
    // Stable presentation-only fingerprint, never used as a cryptographic digest.
    let value = 2166136261
    for (const character of reference) value = Math.imul(value ^ character.charCodeAt(0), 16777619)
    return Array.from({ length: 4 }, () => { value = Math.imul(value ^ (value >>> 13), 16777619); return (value >>> 0).toString(16).padStart(8, '0') }).join(' ')
  }
  return reference
}
