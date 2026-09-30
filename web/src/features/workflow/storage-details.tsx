import { Database, KeyRound, ShieldCheck } from 'lucide-react'
import type { DocumentRecord } from '@/domain/catalog-schema'
import type { DocumentVersion } from '@/domain/document-selectors'
import { digestDisplay } from '@/data/document-content'
import { reviewLabels } from '@/domain/labels'
import { Card } from '@/components/ui/card'

export function StorageDetails({ doc, version }: { doc: DocumentRecord; version: DocumentVersion }) {
  return <Card className="panel storage-panel"><details><summary>Depolama ayrıntıları</summary><p className="muted-copy">Belge içeriği ile kurumların paylaştığı kayıt birbirinden ayrı tutulur.</p>
    <div className="storage-grid"><section><h3><Database size={18} />Şifreli belge deposu</h3><dl className="detail-list"><div><dt>İçerik</dt><dd>{doc.title} · v{version.versionLabel}</dd></div><div><dt>Depolama referansı</dt><dd>{doc.code} / {version.versionLabel}</dd></div><div><dt>Anahtar erişimi</dt><dd>Proje ve belge yetkisi doğrulandığında açılır</dd></div></dl></section>
    <section><h3><ShieldCheck size={18} />Ortak kayıt</h3><dl className="detail-list"><div><dt>Belge ve sürüm</dt><dd>{doc.code} · v{version.versionLabel}</dd></div><div><dt>Beklenen içerik özeti</dt><dd><code>{digestDisplay(version.expectedDigestRef)}</code></dd></div><div><dt>İş durumu</dt><dd>{reviewLabels[version.reviewStatus]}</dd></div></dl><p className="helper-text">Onaylar ve işlem referansları bu sürüme bağlanır. Belgenin tam içeriği ortak kayıt alanında yer almaz.</p></section></div>
    <div className="inline-note"><KeyRound size={19} /><p>İçerik şifrelemesi dosyayı korur. ML-KEM, içerik anahtarının güvenli biçimde kurulması ve korunması adımında yer alır. ECDSA ve ML-DSA ise imzalayanı ve belge bütünlüğünü doğrulayan imza bileşenleridir.</p></div>
  </details></Card>
}
