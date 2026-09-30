# QUANTURA Demo — Teknik Uygulama ve Entegrasyon Rehberi

**Belge sürümü:** 1.9  
**Tarih:** 30 Eylül 2026  
**Durum:** P1–P7 tamamlandı; 140 otomatik test, tip/lint ve üretim derlemesi geçti. P7 dosya ve sunum sözleşmeleri 1.7 bölümündedir. Sıradaki P8 temiz kurulum, son doğrulama ve yayın. Tarayıcı sonuçları ve sınırları: [Çalışma Kaydı](QUANTURA-Demo-Calisma-Kaydi.md).  
**Hedef okuyucu:** Uygulamayı geliştirecek Codex ve projeyi devralan geliştirici.

Bu belge geliştirme boyunca teknik başvuru kaynağıdır. Paket seçimi, importlar, dosya sorumlulukları, veri sözleşmeleri, durum geçişleri, entegrasyon sırası, hata davranışları, testler ve teslim koşullarını birlikte tanımlar. İçindeki kod blokları gelecekte uygulanacak sözleşme ve yapılandırma örnekleridir; çalıştırılmış uygulama kodu değildir.

Bir plan bütün hataların olmayacağını garanti edemez. Buradaki yaklaşım, uyum varsayımlarını açık hâle getirmek ve her birini ilgili aşamada kurulum, tip denetimi, derleme veya davranış testiyle doğrulamaktır. **Doğrulanmamış madde tamamlandı sayılmaz.**

| Aranan konu | Bölümler |
|---|---|
| Kapsam, ortam ve sürüm politikası | 0–4 |
| Config, import, dosya ve katman sınırları | 5–8 |
| Şema, veri, yetki ve komutlar | 9–14 |
| Ağ, kesinleşme, denetim ve kalıcılık | 15–18 |
| Router, ekranlar, tasarım ve hatalar | 19–22 |
| Yayın, izlenebilirlik ve test matrisi | 23–25 |
| Yürütme sırası, teşhis ve çalışma kaydı | 26–30 |

## 0. Belgelerin görevleri ve devam etme kuralı

1. Kullanıcının en son açık talimatı kapsam ve tercihleri belirler.
2. [Güncel Plan ve Senaryo](QUANTURA-Demo-Guncel-Plan-ve-Senaryo.md): ürünün neyi göstereceği.
3. [Kodlama Planı](QUANTURA-Demo-Kodlama-Plani.md): P1–P8 geliştirme sırası.
4. Bu rehber: bu kapsamın hangi teknik sözleşmelerle uygulanacağı.
5. Eski araştırma raporları: anlatım ve kavram desteği; otomatik ek geliştirme kapsamı değildir.

Bir sonraki kodlama oturumunda önce bu üç planın ilgili bölümleri, mevcut dosyalar ve son çalışma kaydı okunur. Mevcut kod incelenmeden sıfırdan iskelet kurulmaz. Karar değişirse önce etkilenen sözleşme ve test beklentileri güncellenir; birbirini çürüten iki plan bırakılmaz.

Kullanıcının “ilk aşamadan kodlamaya başla” talimatıyla P1 kuruldu. Uygulama kökü `web/` olarak belirlendi; eski kaynak raporları korunur. Sonraki aşamada mevcut uygulama genişletilir, yeniden iskelet kurulmaz. Yayın bu iş paketinde yapılmadı.

## 1. Doğrulanmış başlangıç durumu

| Konu | 28 Eylül 2026 gözlemi | Geliştirmede yapılacak |
|---|---|---|
| Çalışma alanı | Windows; PowerShell; METUChain Qore klasörü | Komutlarda çalışma dizinini açık belirt |
| Kaynaklar | Altı proje kaynağı, README ve iki mevcut plan | Kaynak raporları koru |
| Uygulama | web/ altında P1–P7 tamamlandı; ana akış, olumsuz dallar, sunum kontrolleri ve 140 otomatik test var | P8 temiz kurulum, son prova ve yayın |
| Node | Yerelde v22.16.0 | Başlangıçta tekrar ölç; paket engine koşullarıyla karşılaştır |
| npm | Yerelde 10.9.2 | Varsayılan paket yöneticisi npm |
| Git | Git çalıştırılabilir dosyası mevcut | Bir Git deposu olduğu varsayılmaz |
| Hosting | Vercel seçildi; kök web, base / | Yapılandırma hazır; gerçek URL kontrolü yayın sonrasında |

Vite'ın incelenen kılavuzu Node 20.19+ / 22.12+ gereksinimini bildiriyor; mevcut Node bu alt koşulu sağlıyor. Diğer paketlerin ve seçilen şablonun gereksinimleri ayrıca kontrol edilir. Bu gözlem bütün paket ağacının test edildiği anlamına gelmez. [Vite başlangıç kılavuzu](https://vite.dev/guide/)

### 1.1 P2 uygulama kaydı · 29 Eylül 2026

Bu bölüm, aşağıdaki geniş hedef şemalarından bugün uygulanmış olan alt kümeyi ve gerçek dosya adlarını belirtir. Yeni paket eklenmedi; P1 lockfile ve import yapılandırması korundu.

| Sorumluluk | Gerçek dosya (web/src/ altında) |
|---|---|
| Zod şemaları ve çıkarılan TypeScript tipleri | domain/schemas.ts |
| Sabit profil/kurum kimlikleri | domain/catalog-schema.ts |
| Bağımsız başlangıç durumu | data/create-initial-state.ts |
| Yetki, mantıksal saat ve erişim bağı | domain/permissions.ts |
| Saf komut, rezervasyon, ilerletme, kesinleşme | domain/engine.ts |
| Şema ve kayıt ilişkisi doğrulaması | domain/validate-snapshot.ts |
| Hata kodları ve Türkçe etiketler | domain/errors.ts, labels.ts |
| Domain ve sunum store | state/create-domain-store.ts, create-presentation-store.ts |
| Zamanlayıcı yaşam döngüsü | simulation/create-runner.ts |
| Storage, zarf çözümleme, tek yazıcı kilidi | infrastructure/storage/{validated-storage,migrations,storage-lease}.ts |
| Bootstrap, hydration, reset, recovery | app/{bootstrap,create-demo-runtime}.ts |

- Şimdilik şemalar tek schemas.ts, işlem fonksiyonları tek engine.ts içindedir. P3–P5 büyüdükçe rehberdeki alt dosyalara ayrılabilir; boş modül oluşturulmadı. Domain katmanı React/Zustand/timer/storage import etmez.
- Snapshot adı kodda **Snapshot**. Normalleştirilmiş entities tablolarına transactions, auditEvents, blocks tabloları ve sıralı transactionIds/eventIds/blockIds dizileri eşlik eder. proofBatches ve Merkle alanları P5'te eklenecek.
- Credential yetkileri permissions dizisidir. ActorContext actorId/organizationId/credentialId/projectId taşır; command kind ve hedefler Transaction.command içinde yakalanır. Kaynak rezervasyonu bekleyen transaction.resourceKeys alanından türetilir.
- Belge candidateVersionId/effectiveVersionId ayrımını ve sürüm geçmişini taşır. AccessCheck ve VerificationResult aktör + credentialRevision + sürüme bağlıdır. SignatureBundle işlem anahtarına, aktöre, credential'a ve sürüme bağlıdır.
- Uygulanan sekiz komut: VERIFY_ACCESS, VERIFY_INTEGRITY, SUBMIT_SPECIFICATION, APPROVE_SPECIFICATION, REQUEST_REVISION, REJECT_SPECIFICATION, CREATE_REVISION, REVOKE_CREDENTIAL. İlk iki komut yereldir; diğerleri runner üzerinden kesinleşir. Üretim/kalite/teslim/sözleşme komutları P4'te union ve handler'a birlikte eklenecek.
- WorkOrder ve Contract başlangıç kayıtları hazır; lots, qualityReports, deliveries, paymentRequests tabloları boştur. İlerideki alanların genişletilmesi schemaVersion değerlendirmesi gerektirir.
- AuditEvent şu an kind, actorId, tek targetId, outcome/reasonCode, transactionId, ledgerStatus ve blockId taşır. batchId, hedef filtreleri ve ZK/açıklama ayrıntısı P5'tedir. Başarılı yerel kontrol otomatik anchored yapılmaz; kesinleşen işlemin olay kaydı kendi bloğuna bağlanır.
- SCHEMA_VERSION=1, catalogVersion=k17-v1, anahtar quantura-demo:domain. Zarf {version,state:{snapshot}} şeklindedir. P1 kalıcı kayıt üretmediği için eski sürüm dönüşümü yoktur; 0/ileri/bilinmeyen sürüm açık kurtarma yoluna gider. Migration'ın tek sahibi migrations.ts dosyasıdır.
- Hata kodlarının çalışan tek kaynağı errors.ts'dir. İleriki bölümlerdeki ayrıntılı hata ailesi P3–P6 hedefidir; bugün geniş kodlar (CREDENTIAL_EXPIRED, INTEGRITY_REQUIRED, SIGNATURE_INVALID, STALE_VERSION gibi) Türkçe mesajlara eşlenir.
- P2 aşamasındaki Presentation store profil/senaryo seçer; P7'de kalıcı olmayan metin ve hareket tercihleri eklendi (1.7). Recovery ve storage modu RuntimeStatus store'undadır; son komut geri bildirimi bileşen içinde tutulur. Hook'lar useDemoSelector, useDomainSelector, useRuntimeStatus ve useDemoActions olarak ayrılır.
- Runner 650 ms faz adımları kullanır. Görünmeyen sayfada timer iptal edilir; görünür olunca mevcut fazdan başlar. Reload pending işlemi açık devam onayına alır. pagehide/HMR dispose timer ve kilidi bırakır; BFCache dönüşü yeni bootstrap için reload yapar.
- UI kapsamı: erişim/bütünlük/gönderim, temel işlem listesi, ağ bağlantı anahtarları, ortak durumdan belge/denetim sayıları, reset ve recovery. Ayrı iki imza paneli, ZK görünümü ve kurum karar formları P3; revizyon/iptal gibi olumsuz dal ekranları P6 kapsamındadır.

**Doğrulama:** app/node/test tipleri, lint, 54 Vitest testi ve üretim derlemesi geçti. Ekran denemelerinin ve kapsam sınırlarının ayrıntısı çalışma kaydındadır. Bu tamamlanma yalnız P2'yi kapsar.

### 1.2 P3 uygulama kaydı · 29 Eylül 2026

P2 çekirdeği ve schemaVersion=1 korunarak belge akışının ekranları tamamlandı. Paket, lockfile, alias, araç yapılandırması, kalıcı şema ve komut listesi değişmedi. P2 bölümündeki UI sınırları o aşamanın tarihî kaydıdır; güncel karşılıklar aşağıdadır.

| Sorumluluk | Gerçek dosya (web/src/ altında) |
|---|---|
| Belge/sürüm çözümleme, erişim, sınırlı kanıt ve bekleyen iş seçicileri | domain/document-selectors.ts |
| Sürüm şablonuna bağlı hazır içerik ve görünen özetler | data/document-content.ts |
| Yetki belgesi, beş kontrol, açıklanan/paylaşılmayan bilgiler | features/identity/identity-page.tsx |
| Belge içerik kapısı, bütünlük ve bağlı işlem panelleri | features/workflow/document-page.tsx |
| Hazır HTML belge ve depolama ayrımı | features/workflow/{document-preview,storage-details}.tsx |
| ECDSA/ML-DSA bileşenleri ve kurum kararı | features/workflow/signature-panel.tsx |
| Kesinleşmeye bağlı onay çizelgesi, profil geçişi ve imza geçmişi | features/workflow/approval-timeline.tsx |
| Profile göre bekleyen belge / hazır iş emri | components/shared/pending-work.tsx |
| Yeni ekranların uyarlanabilir düzeni | styles/document-flow.css (styles/index.css içinden import) |

- `routes.document(id, versionId?)` belgeye ait sürümü `?version=` ile açar. `routes.identityRequest(documentId, versionId)` erişim isteğini aynı sürüme bağlar. Yabancı/bilinmeyen sürüm sessizce güncel belgeye dönmez; kontrollü bulunamadı ekranı gösterilir.
- `selectDocumentAccess` hem güncel yetkiyi hem aktör/credential revision/proje/sürüm/amaç erişim kaydını arar. Profil değişimi açık içeriği yeniden değerlendirir; yetkisiz profilde ön izleme DOM'a eklenmez. Bu gerçek güvenlik sınırı değildir; hazır veriler istemci paketindedir.
- `selectAccessProof` yalnız proje, belge, sürüm, amaç ve güncel/yetkili sonuçlarını döndürür; aktör adı veya credential nesnesi taşımaz. Kişinin kendi yetki kartı, doğrulayıcıya açıklanan sonuçtan ayrı gösterilir.
- Bütünlük görünümü aktör/sürüm/credential revizyonuna ait **son** kontrolü kullanır. Son kontrol tampered ise original seçildiğinde yeniden doğrulama gerekir. Başarılı kontrolün referansı gönderim komutuna verilir; UI başarı bayrağı üretemez.
- İmza paneli aynı işlem için ECDSA ve ML-DSA'yı ayrı satırlarda gösterir. Hazır fixture seçimi komuta girer; gerçek imza sonucu domain guard'ından gelir. Eksik/geçersiz dört seçenek gönderim oluşturmaz. Tek geçerli komut tek SignatureBundle ve Transaction oluşturur. Yeni paket veya gerçek kriptografi yoktur.
- ML-KEM anahtar kurma/koruma anlatımı depolama alanındadır; içerik şifreleme ve imza bileşenleri birbirine karıştırılmaz. Hazır fingerprint metinleri sunum verisidir, kriptografik hesap değildir.
- İki kurum kendi profilinde aynı sürümün bekleyen işini açar. Profil geçiş düğmeleri açık kullanıcı seçimiyle çalışır. Onay çizelgesi `committed` işlemleri kesinleşmiş gösterir; son commit effectiveVersionId ile workOrder.approvedVersionId'yi bağlar ve iş emrini ready yapar. Üretim kaydı oluşturulmaz.
- Revizyon/ret/iptal çekirdeği P2'de hazırdır; bunların tam kontrol ekranları P6'da kalır. Merkle/batch P5; üretim/teslim/ödeme komutları P4 kapsamındadır.

**Doğrulama:** Beş dosyada 63 Vitest testi, app/node/test tipleri, lint ve üretim derlemesi geçti. Yeni selector testleri ile üç aktörlü runtime akışı eklendi; T03, T05–T09 ve T15'in belge akışı tarayıcıda denendi. Tarayıcı kanıtı ve yapılmayan kontroller çalışma kaydındadır.

### 1.3 P4 uygulama kaydı · 29 Eylül 2026

P1 paket seti ve import/alias yapılandırması korundu. P4, P2 motorunu ve runner'ı genişletir; ikinci bir zamanlayıcı veya backend eklemez. Yukarıdaki P2/P3 bölümleri kendi aşamalarının tarihî durumudur.

| Sorumluluk | Gerçek dosya (web/src/ altında) |
|---|---|
| Yeni komutlar ve v2 kayıt şeması | domain/schemas.ts |
| Tedarik ön koşulları, kaynaklar, imza hedefi ve atomik iş etkileri | domain/supply.ts |
| Hazır kalite/teslim şablonları, dinamik belge bilgileri | domain/evidence.ts |
| Ortak artan ID üretimi | domain/records.ts |
| Tedarik ve sözleşme koşulu seçicileri | domain/supply-selectors.ts |
| Kayıtlar arası tedarik doğrulaması | domain/validate-supply.ts; validate-snapshot.ts içinden çağrılır |
| Üretim/kalite/teslim/ret/düzeltme ekranı | features/workflow/supply-page.tsx |
| Üç koşul ve finans onayı bekleyen talep | features/workflow/contract-page.tsx |
| Denetim olayından dayanak kaydına rota | app/record-routes.ts |
| P4 görünüm stilleri | styles/supply-flow.css; styles/index.css içinden import |
| v1 → v2 dönüşümü | infrastructure/storage/migrations.ts |

- Toplam **15 iş komutu** var. P4'te COMPLETE_PRODUCTION, ATTACH_QUALITY_REPORT, SHIP_DELIVERY, RECEIVE_DELIVERY, ACCEPT_DELIVERY, REJECT_DELIVERY, PREPARE_CORRECTED_DELIVERY eklendi. Önceki sekiz komutun sözleşmesi korunur.
- Üretim/kalite/sevkiyat/düzeltme `produce`, teslim alma/kabul/ret `deliver` iznini kullanır. Mevcut alt yüklenici ve ana yüklenici credentials'ları yeterlidir; rol/kurum ve iptal/tarih kontrolleri her fazda yeniden yapılır. Bu komutlar alt yüklenici + ana yüklenici + orderer ağ katılımını kullanır.
- Kalite, sevkiyat ve kabul/ret yükü `signatureFixture` taşır. Hazır şablon anahtarı kalite sonucunu, miktarı, proje/parti/alıcı/sürüm bağını ve bütünlük sonucunu belirler; UI başarılı sonuç bayrağı gönderemez. Uygun olmayan rapor geçerli olarak kaydedilebilir fakat sevkiyat açmaz; yeni uygun rapor eskisini silmeden eklenir.
- Üretim Lot.transactionId oluşturur. QualityReport.verifiedBy eklendi. Delivery'de receiptId, decisionId, preparationTransactionId ve shipmentTransactionId; ayrı deliveryReceipts/deliveryDecisions tabloları; PaymentRequest.acceptanceDecisionId vardır. İş etkileri yalnız commit'te uygulanır.
- Kalite/teslim belgeleri ilgili commit'te documents/versions tablolarına eklenir. Hazır içerik ve belge bilgisi `documentMetadata`/`documentContent` üzerinden bütün ekranlarda aynı kaynağı kullanır. Belge numarası örneğin K17-KR-017-1; belge sürümü 1.0'dır. Üretimde kullanılan şartname sürümü lot.specificationVersionId'den gelir.
- İmza paketi oluşturulurken kalite veya ilk sevkiyat belgesinin **kararlı sürüm kimliği ayrılır**. Bekleyen transaction'ın imzası bu kimliği taşır; belge entity'si commit'e kadar proje dosyasında görünmez. Validator yalnız tanımlı P4 komutuyla hesaplanan bu bekleyen hedefe izin verir; kesinleşmiş imzanın sürüm kaydı mutlaka mevcut olmalıdır. Bu, bilinmeyen entity referansını genel olarak kabul etme kuralı değildir. İmza geçmişi komutun versionId alanına değil imza paketinin versionId bağına göre okunur.
- İş emri, parti, teslim ve kabulde sözleşme kaynakları bekleyen işlem boyunca rezerve edilir. İlk üretim ayrıca dayanak şartname kaynağını rezerve eder. İlgisiz credential iptali ayrı kaynağı kullanır.
- Fiziksel receipt ödeme üretmez. Kabul, karar + completed iş emri + tek awaiting_finance talebini aynı commit'te oluşturur; delivery_accepted ve payment_requested olayları aynı transaction/block'a bağlanır. Motor bu nedenle tek event yerine eventIds dizisiyle atomik kesinleştirir.
- Ret kararı gerekçeli ve imzalıdır. Düzeltme, previousDeliveryId üzerinden eski kayda bağlı yeni prepared teslim oluşturur. Bu kayıt yeniden sevk ve teslim alınmadan kabul edilemez. Miktar alternatif denemelerden toplanmaz; sözleşme mevcut uygun teslim ve kabul bağlarını okur.
- Kalıcı sürüm **SCHEMA_VERSION=2**; catalogVersion=k17-v1 ve storage anahtarı değişmedi. Migration yalnız P2/P3'ün geçerli, tedarik tabloları boş v1 kaydını dönüştürür. İki boş yeni tablo ekler, geçmişi/ID'leri/bekleyen komutları korur ve v2 tam validator'ından geçirir. Uydurulmuş v1 tedarik kayıtları, bozuk veya desteklenmeyen kayıtlar recovery'de korunur. Migrasyonun tek sahibi migrations.ts'dir.
- Eski related-page.tsx yerine lazy SupplyPage ve ContractPage kullanılır. Aynı /sign/lots/:lotId ve /sign/contracts/:contractId rotaları korunur. `?delivery=` geçmiş teslimi seçer; yanlış partiye ait/bilinmeyen hedef açılmaz, tarihî görünümden güncel iş kararı verilemez. Genel bakış, bekleyen işler, belge listesi, SIGN ve AUDIT ortak P4 durumunu okur.

**Doğrulama:** Altı test dosyasında 89 test; app/node/test tipleri, lint ve üretim derlemesi başarılı. T02, T11–T14, T26 dayanak bağlantıları, T34; v1 migration, pending kabul/reload, reset ve iptal yarışı sınandı. Tarayıcı ve yayın sınırlarının ayrıntısı çalışma kaydındadır. Merkle/batch, ayrıntılı audit filtreleri ve hareketli ağ anlatımı P5 kapsamındadır.

### 1.4 P5 uygulama kaydı · 29 Eylül 2026

**Kapsam:** Kapsam/kurum/sonuç/kayıt yeri filtreli denetim zaman çizelgesi, olay ayrıntısı, karar gerekçesi, dayanak bağlantıları, blok ve Merkle kanıt görünümü, seçili işleme bağlı hareketli ağ anlatımı tamamlandı. P1 paket seti ve P4'ün 15 komutu korundu. Gerçek hash, Fabric veya dış servis eklenmedi.

| Sorumluluk | Güncel dosya / eşleme |
|---|---|
| Kalıcı şema | domain/schemas.ts: SCHEMA_VERSION=3, AuditEvent.batchId, BlockRecord.proofBatchId, snapshot.proofBatches; katalog k17-v1 |
| Kanıt grubu | domain/audit-proof.ts: createProofBatch, foldProof, anchorProof, verifyAuditProof; React/storage/timer bağımlılığı yok |
| Kapsam ve kayıt bağı | domain/audit-selectors.ts: görünür olay/işlem, eventTargets, filtre/arama, gerekçe; network-selectors.ts: faz, gerekli/kapalı düğümler ve hareket durumu |
| Kesinleşme | engine.ts mevcut atomik commit içinde iş olayı + blok + proofBatch oluşturur; UI sonucu üretmez |
| Hydration | validate-snapshot.ts kanıt yolu/kök/sıra/blok/olay bağlarını denetler; migrations.ts strict v1/v2 şekillerini v3'e dönüştürür |
| AUDIT | features/audit/{audit-page,audit-detail}.tsx; URL query: target, event, block, batch, ledger, outcome, organization, q |
| Ağ | features/network/{network-page,network-diagram}.tsx; URL query: transaction; SVG ve altı adımlı panel aynı transactionId/phase kullanır |
| Bağlantılar | app/routes.ts üreticileri, record-routes.ts; belge/parti/sözleşme → filtreli AUDIT → aynı ağ işlemi → kanıt grubu |
| Görünüm ve test | styles/audit-network.css; tests/unit/audit-network.test.ts, tests/helpers/legacy.ts; runtime testine pending/grup/reset denetimleri |

**Sabit grup politikası:** Her kesinleşmiş blok, yalnız kendi committedEventIds sırasındaki iş olaylarından bir anchored grup taşır. Kabul ve ödeme aynı grupta iki yapraktır; tek olaylı blokta yaprak köktür. Yerel erişim/bütünlük/başarısız kontrol olayları otomatik gruba alınmaz, blockId/batchId=null kalır. Bölüm 17.2'deki yerel olayları sonraki gruba alma seçeneği uygulanmadı; böylece yerel kontrole sonradan ortak kayıt güvencesi atfedilmez. Pending grup veya VERIFY_AUDIT_PROOF komutu oluşturulmaz; doğrulama salt okumadır.

**Merkle tanımı:** Yaprak referansı olay kimliği ve değişmez olay alanlarının kararlı gösterim fingerprint'inden üretilir; blockId/batchId/ledgerStatus dışarıda kalır. Ara düğüm sıralı sol/sağ çocuk referanslarına bağlıdır. Bu fingerprint kriptografik hash değildir. Tek sayılı seviyede son düğüm eşlenir; path her seviyede siblingRef ve left/right yönü taşır. Kök, yapraklar ve yollar batch içinde saklanır; render veya yenilemede değişmez. Doğrulama aynı sıralı olaylardan beklenen ağacı ve blok/işlem bağlarını karşılaştırır; olayın iş açısından doğruluğunu kanıtladığını iddia etmez.

**Dönüşüm:** v1 için P4 dönüşümündeki iki teslim tablosu eklenir; ardından v2 alanları strict legacySnapshotV2Schema ile okunur. Eski blokların mevcut olaylarından deterministik gruplar oluşturulur; kimlik, sequence, işlem sahibi, onay, ödeme, saat veya sayaçlar yeniden yazılmaz. Yerel olaylar yerel kalır. Dönüştürülmüş bütün snapshot tekrar doğrulanır; bozuk eski bağlar düzeltilmiş sayılmaz. v3'te eksik/bozuk kanıt otomatik yeniden üretilmez, kurtarma akışına gider.

**Görünürlük ve ağ:** Güncel audit yetkisi olan profil proje kayıtlarını, diğer profiller yalnız kendi olay/işlemlerini görür. URL ve filtre bu sınırı genişletmez; profil değişiminde ayrıntı/kanıt sonucu yeniden değerlendirilir. Denetçi belge içeriği guard'ını atlayamaz. Ağ gerekliNodes politikasını okur; ilgisiz kurum kesintisi tek başına işi engellemez. waiting_network, resumeRequired, rejected ve committed durumlarında hareket yoktur. Bağlantı geri gelse de açık devam gerekir. CSS hareketi yalnız sunumdur, timer/commit çağırmaz; reduced-motion kuralı hareketi kapatır.

**Doğrulama:** Yedi dosyada 113 test; tip/lint ve derleme geçti. T16, T26–T27 çekirdeği; 1/2/3/5 yaprak, bozuk kök/yol/yön/sıra/olay/anchor, v1/v2 kayıt dönüşümü, yerel kanıt yokluğu, ret gerekçesi, revizyon dayanağı, görünürlük, tekrar devam ve reset doğrulandı. Browser sonuçları ve gerçek test sınırları çalışma kaydındadır.

### 1.5 Sözleşme sonucu düzeltmesi · 30 Eylül 2026

**Güncel karar:** Ayrı ödeme akışı veya finans departmanı/onayı yoktur. Ana sonuç **Sözleşme koşulları sağlandı**; açıklama **Ödeme tetikleme kaydı otomatik oluşturuldu**. Dış finans sisteminde süreç başlatıldığı, ödeme emri verildiği veya para aktarıldığı gösterilmez. Bu, üç koşulun tamamlanmasının otomatik sözleşme sonucudur. Bu düzeltme sırasında P6 henüz başlatılmamıştı; sonraki P6 çalışması 1.6 bölümündedir.

- On adet teslim + uygun kalite raporu + imzalı kabul, aynı kabul commit'inde tek tetikleme kaydı oluşturur. Ek kullanıcı eylemi, ağ işlemi veya finans rolü eklenmez. Tekrar kabul, yenileme veya ekran geçişi ikinci kayıt üretmez.
- **SCHEMA_VERSION=4**, catalogVersion=k17-v1 ve storage anahtarı korunur. Güncel payment status yalnız `triggered` olabilir. `awaiting_finance` ve `paid` güncel şemada reddedilir.
- Depolamadaki `paymentRequests`, `contract.paymentRequestId` ve olay türü `payment_requested` uyumluluk için korunur; bu teknik adlar artık tetikleme kaydını temsil eder. Event kind mevcut kanıt yaprağına katıldığı için değiştirilmez. Görünen AUDIT etiketi **Ödeme tetikleme kaydı oluşturuldu** olur.
- `schemas.ts` içindeki strict `legacySnapshotV3Schema`, eski finans bekleme durumunu tanımlar. `legacySnapshotV2Schema` bu tarihî şekilden türetilir; güncel ödeme şemasını yanlışlıkla eski kayda dayatmaz.
- `migrations.ts`: v1/v2 eski şekil kontrolünden sonra mevcut kanıt alanları eklenir ve durum dönüştürülür. v3'te yalnız durum dönüştürülür; olaylar, bloklar, kanıt grupları/yaprakları/kökleri, işlem kimlikleri, sayaçlar, saat ve bekleyen işlemler aynen korunur. Bütün sonuç güncel validator'dan geçer. Bozuk eski kanıt veya kayıt bağı yeniden üretilip onarılmaz.
- Sözleşme, parti, genel bakış, SIGN özeti, AUDIT etiketi, kayıt bağlantısı, senaryo açıklaması ve hazır sözleşme içeriği birlikte güncellendi. Parti durumu **Teslim kabul edildi** olarak kalır.
- Test yardımcılarında gerçek v3 `awaiting_finance` örneği bulunur; v2/v1 örnekleri ondan türetilir. v3 tamamlanmış/bekleyen/boş kayıt, ikinci okuma, pending kabulde açık devam ve tek tetikleme, bozuk kanıt/olay/kabul bağı/durum reddi doğrulanır.
- Paket, lockfile, alias ve araç yapılandırması değişmedi. Yeni import yalnız migration ve testlerdeki eski şema/fixture yardımcılarıdır.

**Doğrulama:** `npm.cmd run check` başarılı: yedi dosyada 120 test, üç TypeScript projesi ve sıfır uyarılı lint. `npm.cmd exec vite -- build` başarılı. Tarayıcı gözlemleri ve sonraki somut iş çalışma kaydına yazılır. 1.1–1.4 bölümlerindeki sürüm/sonuçlar tarihîdir; güncel uygulamada bu bölüm önceliklidir.

### 1.6 P6 uygulama eşlemesi · 30 Eylül 2026

**P6 kapanış kaydı:** Olumsuz dal ve devam yolu ekranları uygulandı. Tip/lint, sekiz dosyada 135 test ve üretim derlemesi geçti. Revizyon/ret/yeni sürüm tarayıcı zinciri doğrulandı. Kullanıcının son onayıyla T17'nin iptal kesinleştirme, eski işin reddi ve Can'la yeni gönderim adımları ayrı 4175 oturumunda tamamlandı. Aynı iş kuralları otomatik testte de geçer. Sonraki P7 sonuçları 1.7 bölümündedir.

| Sorumluluk | Gerçek dosya |
|---|---|
| Geçerli profil, yeni sürüm koşulu, iptal/bekleyen işlem seçicileri | web/src/domain/recovery-selectors.ts |
| Gerekçeli kurum kararı | web/src/features/workflow/review-decision-form.tsx |
| Yeni sürüm oluşturma ve eski sürüme gezinme | web/src/features/workflow/revision-panel.tsx |
| Otorite yetki yönetimi ve ilgili yetki ayrıntısı | web/src/features/identity/credential-management.tsx |
| Erişim engelinden geçerli profile dönüş | web/src/components/shared/access-recovery.tsx |
| Görsel kurallar | web/src/styles/recovery-flow.css; styles/index.css içinden alınır |
| Olumsuz dal/geri dönüş doğrulamaları | web/tests/unit/recovery.test.ts; tests/integration/runtime.test.ts |

- `document-page`, `signature-panel`, `approval-timeline`, `identity-page`, `pending-work`, `document-selectors` ve `record-routes` bu bileşen/seçicilere bağlandı. Yeni importlar mevcut `@/` alias'ını ve klasör içi göreli yolları kullanır. React hook'ları, React Router, mevcut shadcn/Base UI ve ortak runtime kullanılır; yeni paket yoktur.
- Karar formları mevcut `REQUEST_REVISION` ve `REJECT_SPECIFICATION` komutlarına gider. Gerekçe trim sonrası 3–400 karakterdir. Doğru kurum/aşama, geçerli yetki, sürüme ait erişim ve bekleyen iş engeli korunur. Karar kesinleşmeden başarılı iş sonucu gösterilmez. Ret/revizyon kararına ayrıca sahte hibrit imza eklenmez; komutun mevcut sözleşmesi kullanılır.
- `CREATE_REVISION` yalnız güncel durmuş adaydan, üretim öncesinde kullanılabilir. `pendingForVersion`, belge kaynak rezervasyonunu da izler; yeni sürüm işlemi belge ayrıntısında görünür. Kesinleşince v1.1, sonraki döngüde v1.2 oluşur. Önceki içerik/imza/kararlar korunur; yeni erişim, bütünlük, gönderim ve kurum onayları gerekir. Açık tarihî URL eski sürümde kalır; sürümsüz belge URL'si yeni adayı izler.
- Yetki iptali yalnız otoriteden ve gerekçeyle başlatılır. İptal işlemi beklerken yetki aktif kalır. Kesinleşince yeni erişim ve bekleyen işlemin devamı güncel yetkiyle değerlendirilir; geçmiş kararlar silinmez. Form aktör/hedef değişiminde sıfırlanır. Kendi yetkisini iptal etme kontrolü gösterilmez.
- İptal ayrıntısı gerekçe, karar sahibi, blok ve etkilenen bekleyen işleri gösterir. `?credential=` bağlantısı ilgili kaydı açar; otorite/denetim yetkisi veya kendi kaydı sınırı uygulanır. Yetkisiz profil içerik açamaz. İptal edilen mühendis için aynı kurumun geçerli yedek profili önerilir; profil değişimi açık kullanıcı eylemidir ve yeni erişim gerekir. Geçerli alternatif yoksa sıfırlama yolu açıklanır.
- Onay zaman çizelgesi revizyon/ret kararını başarı onayı gibi göstermez. Sonraki aşamalar o sürümde durdurulur. Sonraki kurum için yetkisi iptal edilmiş profil önerilmez.
- **SCHEMA_VERSION=4**, catalogVersion=k17-v1, 15 komut ve mevcut kalıcılık sözleşmesi korundu. Yeni persisted alan, migration, dış servis, auth, DB, blockchain veya kriptografi yoktur. Paket/lockfile/yapılandırma değişmedi.

**Doğrulama:** Ana yüklenici ve otorite × revizyon/ret dört kombinasyonu; yeni sürümle üretimden tek tetikleme kaydına tam dönüş, geçmiş/kanıt bağları, v1.2, eski aday reddi, geçersiz gerekçe, yetkisiz iptal, bekleyen işin iptal sonrası reddi ve Can'ın yeni gönderimi test edildi. Pending revizyon reload sonrasında açık devam ister, eski aktörünü korur ve tek v1.1 üretir. T06–T07, T13, T16–T18, T28 ve T36 mevcut testleri de geçti. T17 tarayıcıda kapatıldı: iptal #1 blok, eski Ece işlemi reddedildi/bloksuz, Can yeni gönderimi #2 blok; yenilemede iptal ve kayıtlar korundu. Ayrıntılar ve gerçek test sınırları çalışma kaydındadır.

### 1.7 P7 uygulama eşlemesi · 30 Eylül 2026

**Durum:** Sunum ve erişilebilirlik iyileştirmeleri tamamlandı. Mevcut tasarım geliştirildi; iş kuralları yeniden yazılmadı. Tip/lint, dokuz dosyada 140 test ve üretim derlemesi geçti. Tarayıcı provası ana 5173 kaydından ayrı 5177 oturumunda yürütüldü.

| Sorumluluk | Gerçek dosya |
|---|---|
| Metin büyütme, hareket azaltma, tam ekran kontrolleri | web/src/components/shared/presentation-controls.tsx |
| Tarayıcıya ait fullscreen durumunun hata kontrollü adaptörü | web/src/lib/fullscreen.ts |
| Kök metin ölçeği ve Motion tercihi | web/src/app/presentation-preferences.tsx; main.tsx |
| Kalıcı olmayan sunum tercihleri | web/src/state/create-presentation-store.ts |
| Gezinme iskeleti, içerik Suspense sınırı ve odak | web/src/app/app-shell.tsx; router.tsx |
| Sıfırlama penceresinin açan düğmeye odak dönüşü | web/src/components/shared/session-controls.tsx |
| Tema ve responsive kurallar | web/src/styles/index.css; presentation.css; mevcut beş özel CSS dosyası |
| Klavyeden kaydırılabilir tablo ve ağ şeması | web/src/components/shared/document-list.tsx; features/network/network-diagram.tsx |
| Tercih ve fullscreen hata sözleşmeleri | web/tests/unit/presentation.test.ts |

- `PresentationState` içine `textScale: 100 | 125 | 150 | 200` ve `reduceMotion: boolean` eklendi. Yalnız izin verilen ölçekler kabul edilir. Rol/senaryo değişiminde korunur; yenileme ve merkezi reset ile %100/manuel hareket azaltma kapalı durumuna döner. Cihazın hareket azaltma tercihi ayrıca uygulanır. Bu alanlar localStorage'a yazılmaz.
- `PresentationPreferences`, font büyüklüğünü kök öğeye yüzde olarak uygular. Özel ekran stillerindeki metinler rem birimindedir. %150 ve %200'de gezinme üst alana, içerik panelleri tek sütuna geçer. Dar görünümde uzun etiketler sarılır; tablo ve SVG yatay taşması kendi odaklanabilir bölgesinde kalır. 1366 genişlikte ağ tek sütundur; 1920'de yan yana görünür.
- Ortak birincil, arka plan, kenarlık, ikincil metin ve odak renkleri `styles/index.css` kök değişkenlerinden gelir; portal pencereleri de aynı temayı kullanır. Fontlar yerel Geist paketinden alınır.
- `MotionConfig` mevcut `motion/react` importuyla kullanılır. Geçiş 0,16 saniyedir; cihaz veya manuel reduced motion etkinse giriş hareketi kapalıdır. CSS ağ hareketi de durur; faz etiketleri ve iş süreci devam eder. Animasyonlar domain durumunu güncellemez.
- Fullscreen isteği kök HTML öğesinde çalışır; pencereler görünür kalır. Gerçek durum `fullscreenchange` ve `document.fullscreenElement` üzerinden okunur; başarılı istek uydurma aktif bayrak üretmez. Desteksiz API veya reddedilen giriş/çıkış hata metni gösterir, iş durumunu değiştirmez. Tek seferde tek istek alınır. Escape önce açık pencere/profil menüsünü kapatır; başka açık yüzey yoksa tam ekrandan çıkar.
- Suspense yalnız içerik alanını sarar. Rota yüklenirken gezinme/profil/sunum kontrolleri görünür kalır. Rota, belge sürümü veya runId değişiminde ana içerik odaklanır ve üstten açılır; denetim filtrelerinin query değişimleri odağı çalmaz. Reset penceresi `DialogTrigger` ile açılır; vazgeçme/Escape odağı açan düğmeye döndürür.
- Yeni paket, lockfile, kalıcı şema, migration veya domain komutu yoktur. `SCHEMA_VERSION=4`, katalog k17-v1 ve P1 paket seti korunur. Yeni iç importlar mevcut `@/` alias'ını kullanır.

**Doğrulama sınırı:** 1366×768 ve 1920×1080, 320/375 piksel dar ekran, %200 uygulama metni, klavye/odak, manuel reduced motion, tam ekran/Escape, pending gezinme ve bitiş/reset tarayıcıda kontrol edildi. Fullscreen destek/izin/çıkış hataları adaptör birim testlerinde sınandı. Sistem ayarı değiştirme, tarayıcı araç çubuğu zoom'u, ekran okuyucu sertifikasyonu, FPS ölçümü ve gerçek sunum cihazı provası yapılmadı. Playwright CLI E2E, temiz npm ci ve gerçek yayın P8 kapsamındadır.

### 1.8 P8 yayın hazırlığı · 30 Eylül 2026

Kullanıcı 20 dakika içinde deploy hazırlığı, ardından GitHub `SweetieBirdX/Quantura` reposuna yükleme istedi. Hedef Vercel olarak seçildi. **Yayın hazırlığı tamam; canlı URL kabulü açık.**

- `web/vercel.json`: Vite, `npm ci --include=dev`, `npm run build`, `dist`. Uygulama identity/sign/audit/network rotaları index.html'e yazılır; assets yollarına SPA rewrite uygulanmaz. Fingerprint varlıklar immutable cache kullanır; MIME sniff engellenir. Vite base `/` ve BrowserRouter korunur.
- Git/Vercel import kökü `web`; yalnız uygulama ZIP'inde kök `.`. Yeni `web/DEPLOY.md` GitHub, ZIP, ayarlar, kontrol adımları ve rol bazlı sunum sırasını içerir.
- `package.json` ve lockfile kök Node engine alanı `^22.13.0` oldu. Vercel'in doğrulanmamış 24 ailesini otomatik seçmesi önlenir; diğer bütün paket sürümleri aynı kaldı. Yerelde Node 22.16.0/npm 10.9.2 ile temiz kurulum doğrulandı.
- `.vercelignore`, node_modules/dist/env ve test çıktısını yükleme dışında tutar. Kök `.gitignore` env, .vercel, .deploy-check ve release dizinlerini dışarıda tutar. Kaynak kod/veri şeması/iş kuralları/importlar değişmedi.
- Temiz doğrulama `.deploy-check/p8-vercel-20260930` içinde aynı kaynak ve lockfile ile, mevcut node_modules kopyalanmadan yapıldı. `npm ci --include=dev --no-audit --no-fund`: 476 paket kuruldu; `npm run check`: 140 test, tip/lint Exit 0; `npm run build`: Exit 0. Windows npm-cache erişim engeli izinli tekrar ile çözüldü. Ana geliştirme sunucusu etkilenmedi.
- Yerel preview gerçek Vercel edge ayarlarının testi değildir. Canlı URL, deployment protection, gerçek deep link/404/cache/MIME kontrolü yayın sonrası tamamlanır. Playwright CLI E2E ve farklı tarayıcı motoru çalıştırılmış gibi kaydedilmez.

Resmî kaynaklar: [Vite SPA](https://vercel.com/docs/frameworks/frontend/vite), [vercel.json](https://vercel.com/docs/project-configuration/vercel-json), [Node ailesi](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [ZIP/Drop](https://vercel.com/docs/drop).

## 2. Sabit kapsam ve mimari kararlar

| Karar | Uygulama karşılığı |
|---|---|
| Ürün adı | QUANTURA Demo |
| Çalışma biçimi | Tarayıcıda çalışan statik React SPA |
| Ekranlar | Genel Bakış, ID, SIGN, AUDIT, Ağ |
| Senaryo görünümleri | Belge ve Yetki, Tedarik Zinciri, Sözleşme; aynı kayıt kümesi |
| Kullanım | Sunum yapan kişi tek tarayıcıda hazır roller arasında geçer |
| Veriler | Hazır, kurmaca ve uygulamayla paketlenmiş içerik |
| Kalıcılık | Aynı tarayıcıda localStorage; kullanılamazsa bellek |
| Dış servisler | DB, gerçek auth, Fabric, IPFS, kripto servisi ve ödeme servisi yok |
| Dosya işlemleri | Hazır belgeler görüntülenir; yükleme gerekmiyor |
| Teknik temsiller | İmza, yetki kanıtı, depolama, ağ ve Merkle davranışları senaryo verisidir |
| Başlangıç | Ana çalışma ekranı; ayrıca simülasyon tanıtım bandı yok |
| Gerçekleşen son iş | Sözleşme koşulları sağlandı; ödeme tetikleme kaydı otomatik oluşturuldu |
| Dil | Arayüz/belgeler Türkçe; kod ve dosya adları İngilizce/ASCII |

**Tek gerçek durum kaynağı iş modelidir.** Görünüm, animasyon, bildirim, sayaç veya rota iş sonucunu kendi başına üretmez.

İçerik şifrelemesi, ML-KEM ile anahtar kurma/koruma, ECDSA + ML-DSA imzası, kurumun iş onayı ve ağ düğümü onayı ayrı kavramlar olarak modellenir. Bunlar için gerçek algoritma veya protokol uygulaması yazılmaz. Ölçülmemiş TPS, gecikme, güvenlik sertifikası veya çalışan Fabric sürümü gösterilmez.

## 3. Paket ve sürüm yönetimi

### 3.1 Paket envanteri

| Paket / araç | Sınıf | Karar ve entegrasyon sınırı |
|---|---|---|
| react, react-dom | Runtime | Aynı tam sürüm; React 19 ailesi başlangıç adayı |
| react-router | Runtime | Declarative kullanım; v7 ailesi başlangıç adayı |
| zustand | Runtime | v5 ailesi; vanilla store + React bağlayıcıları |
| motion | Runtime | React importları motion/react üzerinden |
| lucide-react | Runtime | Yalnız kullanılan ikonların named importları |
| zod | Runtime | v4 ailesi; saklanan veri ve komut yüklerinde çalışma zamanı doğrulaması |
| shadcn bileşen bağımlılıkları | Runtime | Seçilen Base UI çıktısının gerçekten import ettiği paketler |
| typescript | Geliştirme | Şablon ve araçların desteklediği kararlı sürüm |
| vite, @vitejs/plugin-react | Geliştirme | Karşılıklı peer/engine uyumu; Vite 8 ailesi başlangıç adayı |
| tailwindcss, @tailwindcss/vite | Geliştirme | Tailwind 4 ailesi; Vite eklentisiyle |
| @types/react, @types/react-dom | Geliştirme | Seçilen React ana sürümüyle uyumlu |
| @types/node | Geliştirme | Kullanılan Node ailesiyle uyumlu |
| eslint ve gerekli yapılandırma paketleri | Geliştirme | Seçilen şablonun flat config biçimi korunur |
| vitest | Geliştirme | Seçilen Vite ve Node'u destekleyen sürüm |
| @playwright/test | Geliştirme | Test runner; onunla eşleşen tarayıcı ikilileri |
| shadcn CLI | Kod üretim aracı | Tam sürümü kayıt altına alınır; uygulamaya UI paketi gibi import edilmez |

Zod, önceki üst düzey stack'e bu rehberde eklenen dar kapsamlı yardımcıdır: TypeScript'in localStorage'dan gelen JSON'u doğrulamamasını karşılar. Form framework'ü veya API katmanı eklemek için kullanılmaz. Şema ve tipler aynı tanımdan türetilir. [Zod temel kullanım](https://zod.dev/basics)

Başlangıç adayları kurulum sonucu değildir. İlgili ana sürümler birlikte çözümlenemiyorsa zorlayıcı bayraklarla geçilmez; uyumlu kararlı paket seti seçilir ve karar kaydedilir.

### 3.2 Sürüm çözümleme protokolü

1. Var olan package.json/lockfile varsa okunur; birden fazla paket yöneticisi karıştırılmaz.
2. Yeni projede npm kullanılır; Windows etkileşimli komutları gerekirse npm.cmd/npx.cmd üzerinden yürütülür.
3. Adayların version, engines ve peerDependencies alanları resmî registry'den okunur.
4. React/DOM, tip paketleri, Vite/plugin, Tailwind/plugin, Vitest/Vite ve Playwright/tarayıcı çiftleri değerlendirilir.
5. Tam sürümler kaydedilir; doğrudan bağımlılıklarda exact sürüm tercih edilir.
6. Kurulum sonrası package-lock.json oluşturulur ve korunur.
7. npm ls --depth=0 yanında React ve ana araçların bağımlılık ağacı incelenir.
8. İlk entegrasyon denemesiyle tip denetimi, derleme ve tarayıcı açılışı yapılır.
9. Temiz tekrarlı kurulum npm ci ile doğrulanır; lockfile uyumsuzluğu düzeltilmeden devam edilmez.
10. Sonraki iş paketinde gerekçe olmadan paket yükseltilmez.

Gelecekte kullanılacak okuma komutlarına örnek:

~~~powershell
node --version
npm.cmd --version
npm.cmd view react@19 version engines peerDependencies --json
npm.cmd view vite@8 version engines peerDependencies --json
npm.cmd view @vitejs/plugin-react version engines peerDependencies --json
npm.cmd view vitest version engines peerDependencies --json
npm.cmd ls react react-dom vite @vitejs/plugin-react tailwindcss zustand
~~~

Bu komutlar burada çalıştırılmış kurulum kanıtı değildir. @19/@8 sorguları birden çok sürüm döndürebilir; kurulumdan önce tek tam sürüm seçilir. peerDependencies aralığı yalnız ilk kontroldür; başarılı derleme ve davranış denemesi yine gerekir.

**Yapılmayacaklar:** --force veya --legacy-peer-deps ile çakışmayı örtmek; sebepsiz lockfile silmek; npm ve pnpm lockfile'larını birlikte üretmek; çalışan bileşenleri kontrolsüz yeniden üretmek; rastgele latest paketleri aşama aralarında eklemek.

npm ci mevcut lockfile ile kurulum yapar ve package.json uyuşmazlığında başarısız olur; sürüm dondurmayı sınamak için kullanılacaktır. [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

### 3.3 Doğrulanan P1 sürüm kaydı

28 Eylül 2026: exact bağımlılıklar ve npm lockfile v3 kullanıldı. `npm ci`, `npm ls`, üç ayrı tip denetimi, lint, Vitest ve üretim derlemesi doğrulandı. Registry peer/engine sınırları incelendi; zorlayıcı çözümleme bayrağı kullanılmadı.

| Grup | Tam sürümler | Peer/engine sonucu | Tip/build sonucu | Kayıt tarihi |
|---|---|---|---|---|
| Node + npm | 22.16.0 / 10.9.2; @types/node 22.20.4 | Uyumlu; proje Node >=22.13 koşulunu 22 ailesinde ister | Geçti | 28.09.2026 |
| React + DOM + tipler | react, react-dom, @types/react, @types/react-dom: 19.3.0 | Tek React sürümü; dedupe doğrulandı | Geçti | 28.09.2026 |
| TypeScript + Vite + React eklentisi | 6.0.3 / 8.3.1 / 6.1.1 | Uyumlu | Geçti | 28.09.2026 |
| Tailwind + Vite eklentisi | 4.3.3 / 4.3.3 | Uyumlu | Geçti | 28.09.2026 |
| shadcn CLI + Base UI + yardımcılar | 4.21.0 / 1.8.0; cn 0.4.0, class-variance-authority 0.7.1, tw-animate-css 1.4.0, @fontsource-variable/geist 5.3.0 | Base UI / nova çıktısı | Geçti | 28.09.2026 |
| Router + Zustand + Motion + Lucide + Zod | 7.18.4 / 5.0.15 / 13.4.4 / 1.48.0 / 4.6.5 | Uyumlu | Geçti | 28.09.2026 |
| ESLint + Vitest + Playwright | 10.11.0 / 5.0.2 / 1.63.0 | Uyumlu | Tip/lint/Vitest geçti; Playwright CLI E2E henüz çalıştırılmadı | 28.09.2026 |

Lint yardımcıları: @eslint/js 10.0.1, typescript-eslint 8.71.0, eslint-plugin-react-hooks 7.1.1, eslint-plugin-react-refresh 0.5.7, globals 17.12.0. TypeScript 7.0.2 yerine typescript-eslint'in desteklediği 6.0.3 seçildi. React Router 8.4.0'ın Node >=22.22 koşulu nedeniyle mevcut Node ile uyumlu 7.18.4 seçildi. ESLint 9'un kullanım dışı uyarısı nedeniyle peer koşulları doğrulanarak ESLint 10 seçildi.

shadcn 4.21.0 CLI komutu `--base base --preset nova` kullanır; üretilen components.json stil adı `base-nova` olur. Üretilen bileşenler `cn` paketini doğrudan import eder; lib/utils.ts bu işlevi yeniden dışa açar. Varsayımsal clsx/tailwind-merge importu eklenmedi. Vite 8 için relative config importları `.ts` uzantılı; TypeScript'te `allowImportingTsExtensions` ve `noEmit` birlikte kullanılır. Vendor parçalama Rolldown `output.codeSplitting.groups` API'siyle yapılır.

## 4. Kurulum sırası ve ilk uyum denemesi

1. Planları ve mevcut çalışma ağacını oku; başka çalışma oluşmuşsa hesaba kat.
2. Uygulama kökü `web/` olarak seçildi; bütün npm komutlarını burada çalıştır. Tek uygulama vardır; monorepo/workspaces yoktur. Bu rehberin `src/`, `tests/`, `public/` yolları `web/` altındadır.
3. Dolu klasörde üzerine yazan bir scaffold komutunu körlemesine çalıştırma. Gerekirse boş, belirlenmiş bir alt klasörde şablon üretip yalnız gereken dosyaları kontrollü taşı; mevcut README'yi değiştirme.
4. Bir site becerisi iskelet sağlıyorsa önce mevcut paketlerini incele; ikinci React/Vite veya ikinci UI temeli kurma. Bu rehbere uygun farklılıkları kaydet.
5. React/TypeScript/Vite tabanını kur; yalnız temel ekranı derle.
6. Alias, TypeScript kapsamları ve ESLint'i bağla; kırık import kalmasın.
7. Tailwind 4 Vite eklentisini ve tek CSS girişini bağla.
8. shadcn'i **Base UI** temeli ve Lucide ikonlarıyla kur. Önce Button, Card, Dialog ve Select gibi küçük bir küme ekle.
9. Router'ı bağla; doğrudan alt rota ve geri/ileri gezinmeyi dene.
10. Motion ve Zustand için gerçek örnek içerikli küçük bir yüzey bağla.
11. Zod şema doğrulaması, Vitest ve Playwright runner yapılandırmalarını ekle.
12. QUANTURA adı, proje özeti ve hazır şartname ön izlemesiyle ilk anlamlı ekranı göster.

İlk uyum denemesi aynı ekranda şunları doğrular: Tailwind stilinin görünmesi; shadcn penceresinin açılması/kapanması; Select değişimi; Router linki; Motion geçişi; Zustand seçicisinin güncellenmesi; Lucide ikonunun görünmesi. Bu ekran ayrı bir kalıcı teknoloji galerisi olarak ürüne eklenmez; gerçek ürünün ilk yüzeyidir.

## 5. Yapılandırma sözleşmesi

### 5.1 Modül sistemi ve alias

- Uygulama ESM kullanır; package.json type alanı module olur.
- Tek kaynak alias'ı: @/ → src/.
- Vite, TypeScript, Vitest ve shadcn components.json aynı eşlemeyi kullanır.
- Node yapılandırma dosyaları alias üzerinden uygulama import etmez; tooling altındaki yardımcıyı relative import eder.
- Node'a ait fs/path/process bağımlılıkları tarayıcı kaynaklarına sızmaz.
- Dosya adları küçük harf/kebab-case; React bileşen adları PascalCase; export edilen fonksiyonlar camelCase.
- Named export varsayılandır. Araçların beklediği config default export'ları istisnadır.
- TypeScript türleri import type ile alınır; devasa barrel dosyaları kurulmaz.

Önerilen ortak alias yardımcısının sözleşmesi:

~~~ts
// tooling/paths.ts — ileride oluşturulacak
import { fileURLToPath } from 'node:url';

export const sourceAlias = {
  '@': fileURLToPath(new URL('../src', import.meta.url)),
};
~~~

Vite yapılandırmasının çekirdeği:

~~~ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { sourceAlias } from './tooling/paths';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: sourceAlias },
  base: '/',
});
~~~

base değeri yayın hedefi belirlenince doğrulanır. Örnekler seçilen tam sürümün tipleriyle kontrol edilir; eski bir bundler yapılandırması sırf alışkanlık nedeniyle eklenmez. [Vite ortak ayarlar](https://vite.dev/config/shared-options)

### 5.2 TypeScript kapsamları

| Dosya | Kapsam | Ortam |
|---|---|---|
| tsconfig.json | Ortak compilerOptions; uygulama/test dosyalarını kendiliğinden toplamaz | Ortak |
| tsconfig.app.json | src ve Vite ortam tanımı | ES2022 + DOM + DOM.Iterable; vite/client |
| tsconfig.node.json | vite/vitest/playwright config ve tooling | ES2022; node tipleri |
| tsconfig.test.json | tests altındaki testler ve import ettikleri kaynaklar | ES2022 + DOM; node ve vite/client |

Ortak esaslar: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, noFallthroughCasesInSwitch, forceConsistentCasingInFileNames, module ESNext, moduleResolution Bundler, noEmit. Uygulamada jsx react-jsx ve verbatimModuleSyntax kullanılır. Kullanılmayan kod denetimi app ve test kapsamlarında açık tutulur.

@/* → ./src/* paths eşlemesi ortak yapılandırmadan gerçekten miras alınmalıdır. Sadece editörün importu bulması yeterli değildir. Testlerin tipleri ayrıca kontrol edilir; Playwright veya Vite'ın dönüştürmesi tip denetimi yerine sayılmaz. [TypeScript modül çözümleme](https://www.typescriptlang.org/tsconfig/moduleResolution.html), [Playwright TypeScript](https://playwright.dev/docs/test-typescript)

Vite şablonunun build/reference yapısı seçilecekse bu tabloyla birleştirilir. Bir tarafta tsc -b, diğer tarafta uyumsuz noEmit/composite beklentisi bırakılmaz. Varsayılan yöntem üç kapsamı ayrı tsc --noEmit -p komutlarıyla kontrol etmektir.

### 5.3 CSS ve shadcn

- Tailwind 4 için @tailwindcss/vite kullanılır; aynı işlem hattına ayrıca gereksiz PostCSS Tailwind kurulumu eklenmez.
- Ana CSS src/styles/index.css olur; main.tsx yalnız bunu import eder.
- CSS içinde @import "tailwindcss" bulunur. Eski v3 @tailwind base/components/utilities kurulumu bu yola karıştırılmaz.
- shadcn'in ürettiği gerekli tema ve animasyon CSS importları korunur; paket karşılıkları gerçekten kurulu olmalıdır.
- components.json: SPA'ya uygun rsc false, TSX açık, CSS dosyası doğru, @/components ve @/lib eşlemeleri tutarlı.
- shadcn güncel olarak Base UI'ı varsayılan seçiyor. Bu yeni proje için **Base UI seçimi açık kaydedilir**; Radix örnekleri kopyalanmaz.
- Base UI bileşiminde render, Radix'te asChild kullanılan yerler vardır. Üretilen bileşenin tipi okunmadan prop seçilmez.
- Feature dosyaları temel UI paketine dağınık import yapmaz; yerel components/ui bileşenlerinden kullanır.
- cn yardımcısının üretilen bağımlılığı incelenir. Güncel CLI cn paketi veya farklı bir yardımcı üretebilir; ayrıca alışkanlıkla clsx/tailwind-merge kurulmaz.
- Yeni bir bileşen eklenince dosya, paket, CSS ve primitive importları beraber incelenir.

Bu kurulum yolu resmî Tailwind/shadcn belgeleriyle kontrol edildi. [Tailwind Vite](https://tailwindcss.com/docs/installation/using-vite), [shadcn Vite](https://ui.shadcn.com/docs/installation/vite), [Base UI varsayılanı](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default), [shadcn CLI](https://ui.shadcn.com/docs/cli)

### 5.4 Test yapılandırması

Vitest için ayrı vitest.config.ts kullanılır: defineConfig, vitest/config içinden alınır; sourceAlias paylaşılır; environment node; include yalnız tests/unit/**/*.test.ts ve tests/integration/**/*.test.ts. Playwright dosyaları Vitest'e dahil edilmez. İlk kapsamda jsdom veya React component test altyapısı gerekmiyor.

Ayrı Vitest config'i Vite config'ini otomatik birleştirmez. Alias bilerek paylaşılır; saf iş kuralı testlerine CSS/React eklentileri taşınmaz. [Vitest yapılandırması](https://vitest.dev/config/)

Playwright: testDir tests/e2e; baseURL ile webServer URL aynı; kontrollü preview portu; yayın öncesi testte eski sunucu sessizce yeniden kullanılmaz. Tarayıcı testleri önce build alır, sonra dist ön izlemesine bağlanır. E2E kodunda test/expect yalnız @playwright/test paketinden import edilir. [Playwright webServer](https://playwright.dev/docs/test-webserver)

### 5.5 Script adları

| Script | Beklenen görev |
|---|---|
| dev | vite |
| typecheck:app | tsc --noEmit -p tsconfig.app.json |
| typecheck:node | tsc --noEmit -p tsconfig.node.json |
| typecheck:test | tsc --noEmit -p tsconfig.test.json |
| typecheck | Üç tip denetimini sırayla çalıştırır |
| lint | ESLint; kullanılmayan ve yasak importları da kapsar |
| test:unit | vitest run |
| test:unit:watch | vitest |
| build | typecheck ardından vite build |
| preview | vite preview |
| test:e2e | Güncel build ardından playwright test |
| check | typecheck, lint ve birim/entegrasyon testleri |

Henüz hiç test yazılmamış aşamada testler geçti denmez. P2'den itibaren test:unit boş test kümesini başarı saymaz. npm script'leri Windows ve yayın ortamında taşınabilir tutulur; Unix'e özel rm/cp veya satır başı env ataması kullanılmaz.

## 6. Import ve API kullanım kataloğu

| İhtiyaç | Import yolu / sözleşme | Sık hata |
|---|---|---|
| React hook/tip | react; tipler import type | Her dosyada gereksiz default React |
| Kök render | createRoot: react-dom/client | Eski ReactDOM.render |
| Router | BrowserRouter, Routes, Route, NavLink, Outlet: react-router | v6/v7 ve framework/declarative örneklerini karıştırmak |
| Vanilla store | createStore: zustand/vanilla | Testte global singleton kullanmak |
| React store hook | useStore: zustand | createStore'u React hook sanmak |
| Kalıcılık | persist, type PersistStorage: zustand/middleware | JSON'u doğrulanmış kabul etmek |
| Sığ seçici | useShallow: zustand/react/shallow | Her okumada yeni nesne döndürüp döngü üretmek |
| Hareket | motion, AnimatePresence, MotionConfig, useReducedMotion: motion/react | motion ve framer-motion'u birlikte eklemek |
| Şema | import * as z from 'zod' | JSON.parse sonucunu type assertion ile güvenilir saymak |
| İkon | lucide-react named exports | Tüm ikon kütüphanesini dinamik yüklemek |
| UI | @/components/ui/button vb. | Var olmayan shadcn/ui runtime paketi |
| Sınıf yardımcısı | @/lib/utils | Birden fazla cn uygulaması |
| Birim test | describe, it, expect, vi: vitest | Tarayıcı testinin expect'iyle karıştırmak |
| E2E | test, expect: @playwright/test | Vitest'in aynı testleri toplaması |
| Vite config | defineConfig: vite | test alanını yanlış tipte config'e eklemek |
| Vitest config | defineConfig: vitest/config | Vite alias'ının otomatik geleceğini varsaymak |

Motion için paket adı motion, React giriş noktası motion/react olarak doğrulandı. Router bu projede Declarative modda kullanılacak. [Motion kurulumu](https://motion.dev/docs/react-installation), [Router kurulumu](https://reactrouter.com/start/declarative/installation), [Zustand useShallow](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow), [Lucide React](https://lucide.dev/guide/react)

Import kuralları ESLint'in no-restricted-imports kurallarıyla katman bazında desteklenir. Büyük/küçük harf eşleşmesi Windows'ta gizlenebileceğinden Linux yayın derlemesi de kontrol edilir. Runtime import döngüsü barrel dosyalarıyla gizlenmez.

## 7. Dosya organizasyonu ve sahiplik

Aşağıdaki ağaç hedef yerleşimdir. P1/P2 dosyaları `web/` altında oluşturuldu; P2'nin bazı küçük modülleri 1.1 bölümündeki dosyalarda birleştirildi. İleri aşamaların boş klasörleri kendiliğinden üretilmez.

~~~text
/
  README.md
  Project_Resources/
  package.json
  package-lock.json
  index.html
  components.json
  vite.config.ts
  vitest.config.ts
  playwright.config.ts
  tsconfig.json
  tsconfig.app.json
  tsconfig.node.json
  tsconfig.test.json
  eslint.config.js
  tooling/
    paths.ts
  public/
    favicon.svg
    documents/                 # Yalnız gerekiyorsa statik PDF
  src/
    main.tsx
    vite-env.d.ts
    app/
      bootstrap.ts
      app.tsx
      app-provider.tsx
      app-shell.tsx
      router.tsx
      routes.ts
      error-boundary.tsx
      use-demo.ts
    domain/
      schemas/
        common.ts
        identity.ts
        documents.ts
        supply.ts
        contracts.ts
        ledger.ts
        snapshot.ts
        commands.ts
      types.ts
      errors.ts
      permissions.ts
      invariants.ts
      commands/
        submit-command.ts
        document-commands.ts
        supply-commands.ts
        credential-commands.ts
      transactions/
        advance-transaction.ts
        commit-transaction.ts
        endorsement-policies.ts
      selectors/
        document-selectors.ts
        work-selectors.ts
        audit-selectors.ts
        contract-selectors.ts
      audit/
        append-event.ts
        proof-descriptor.ts
    data/
      catalog.ts
      organizations.ts
      actors.ts
      document-templates.ts
      network-topology.ts
      scenario-fixtures.ts
      create-initial-state.ts
    state/
      create-domain-store.ts
      create-presentation-store.ts
      store-ports.ts
    simulation/
      create-runner.ts
      scheduler.ts
      timings.ts
    infrastructure/
      storage/
        validated-storage.ts
        migrations.ts
        storage-lease.ts
      browser/
        fullscreen.ts
    components/
      ui/
      shared/
        status-badge.tsx
        entity-link.tsx
        operation-feedback.tsx
        empty-state.tsx
    features/
      overview/
      identity/
      workflow/
        documents/
        production/
        delivery/
        contracts/
      audit/
      network/
    lib/
      utils.ts
      format.ts
    styles/
      index.css
  tests/
    unit/
    integration/
    e2e/
~~~

**Sınırlar:** domain kuralları şema ve saf fonksiyonlardır. data başlangıç/fikstür üretir. state veriyi taşır ve domain'e delegasyon yapar. simulation yalnız zamanı/işlem ilerletmesini yönetir. infrastructure tarayıcı kaynaklarına erişir. app bunları birleştirir. features ekranları üretir.

## 8. Modüllerin birbirine bağlanma sözleşmesi

### 8.1 İzin verilen bağımlılıklar

| Katman | Import edebilir | Import edemez |
|---|---|---|
| domain | Kendi alt modülleri, Zod | React, Zustand, Motion, window, storage, features |
| data | domain tipleri/şemaları | store, runner, ekranlar |
| state | domain, Zustand; dışarıdan verilen storage portu | features, router, somut runner |
| simulation | domain tipleri, dar store portu, scheduler | React ekranları, kendi başına localStorage |
| infrastructure | domain şemaları ve gereken tarayıcı API'leri | features, iş kararları |
| components/ui | Seçilen primitive, React, cn | store, senaryo iş kuralları |
| features | app'in hook/komut yüzeyi, domain seçicileri, ortak UI | Başka feature'ın özel iç dosyaları, doğrudan setState |
| app | Diğer katmanları birleştirebilir | Domain'in içine geri import edilmez |

### 8.2 Dışarı açılacak küçük arayüzler

| Birim | Girdi | Çıktı / sorumluluk |
|---|---|---|
| createInitialState | runId, senaryo başlangıç zamanı, katalog | Bağımsız yeni DomainSnapshot |
| validateSnapshot | unknown veri + katalog | Geçerli snapshot veya yapılandırılmış hata |
| evaluatePermission | Snapshot, actor, action, target | İzin veya hata kodu |
| submitCommand | Snapshot, doğrulanmış komut, yakalanmış bağlam | Yeni snapshot + CommandResult |
| advanceTransaction | Snapshot, transactionId, beklenen faz/run | Yeni snapshot; en fazla bir faz ilerleme |
| commitTransaction | Snapshot, transactionId | İş sonucu + olaylar + kayıt bağlantısı tek güncelleme |
| createDomainStore | Seed, validated storage, izin verilen portlar | Okuma, submit, advance, reset |
| createRunner | Dar store portu, scheduler, timing profili | start, stop, resume, dispose |
| useDemoSelector | Saf ve kararlı selector | Gerekli ekran verisi |
| useDemoActions | Aktif profil bağlamı | UI'ın çağırabileceği komutlar |

Saf fonksiyonlar zamanlayıcı başlatmaz ve dış dünyaya yazmaz. ID/zaman kaynakları bağlamdan gelir. Store, runner'ı import etmez; app runner'a store portunu verir. Böylece store → runner → store döngüsü oluşmaz.

app/use-demo ve app-provider yalnız context/hook sınırıdır; app.tsx, router veya feature ekranlarını import etmez. Feature → hook → app root → feature döngüsü bu yolla önlenir. Somut birleştirme bootstrap ve app root'ta kalır.

### 8.3 Başlatma sırası

1. Ortam ve katalog doğrulanır.
2. Saklama için tek yazıcı hakkı edinilir veya bellek modu seçilir.
3. Yeni başlangıç nesnesi ve store oluşturulur; otomatik hydration kapalıdır.
4. Kayıt okunur, sürüm/şema/referansları doğrulanır, gerekiyorsa desteklenen migration uygulanır.
5. Geçerli snapshot yüklenir; hatalı kayıt varsa açık kurtarma görünümü hazırlanır.
6. Presentation store ve komut yüzeyi oluşturulur.
7. Yarım işlemler devam bekler hâle getirilir; kendiliğinden iş sonucu uygulanmaz.
8. React kökü ve router render edilir.
9. Runner yalnız hazır, yazabilir oturumda başlatılır.
10. HMR/dispose/unload davranışı timer, subscription ve yazıcı kilidini temizler.

Bootstrap tek kez çalışacak app servisi olarak tasarlanır; feature mount'larında store yaratılmaz. StrictMode'u kapatarak çift yan etki gizlenmez. [React StrictMode](https://react.dev/reference/react/StrictMode)

## 9. Veri sözleşmeleri

### 9.1 Ortak kurallar

- Kalıcı durum yalnız JSON'a uygun nesne/dizi/string/number/boolean/null içerir.
- Date, Map, Set, function, Promise, DOM düğümü veya timer handle saklanmaz.
- Zamanlar ISO string; sıralama artan sequence; süreler açıkça milisaniyedir.
- Entity tabloları Record<ID, Entity>, gösterim sırası ID dizisidir.
- Aynı verinin farklı ekranlar için kopyası tutulmaz.
- ID'ler ASCII; PARTİ-017 bir görünen etikettir, iç kimlik lot-017 olur.
- Her değişebilir iş kaydı revision alanı taşır; audit eklenmesi bütün kayıtların revision değerini artırmaz.
- Optional alan ile bilinçli boş alan karıştırılmaz; kalıcı ilişkide henüz yok olan değer için null tercih edilir.
- Zod şeması kaydedilen veri için tek tanımdır; TypeScript tipi z.infer ile türetilir.
- Şema kontrolünü referans ve iş kuralı kontrolü izler: doğru tipteki yanlış versionId de reddedilir.

### 9.2 Varlık alanları

| Varlık | Gerekli alanlar ve bağlar |
|---|---|
| Project | id, code, name, orderedQuantity=10, unit, organizationIds |
| Organization | id, displayName, tier; teknik node rolü ayrı tabloda |
| Actor | id, organizationId, displayName, role; credentialIds |
| Credential | id, actorId, issuerOrgId, projectId, permissions, validFrom, validUntil, revokedAt, revision |
| AccessCheck | id, actorId, credentialId, credentialRevision, projectId, versionId, purpose, outcome, disclosedClaims, checkedAt, eventId |
| Document | id, projectId, kind, ownerOrgId, candidateVersionId, effectiveVersionId, versionIds, revision |
| DocumentVersion | id, documentId, versionLabel, templateId, contentVariant, expectedDigestRef, actualDigestRef, previousVersionId, reviewStatus, revision |
| Verification | id, versionId, actorId, requestContextId, contentVariant, expectedDigestRef, actualDigestRef, integrityResult, checkedAt, eventId |
| SignatureBundle | id, actorId, credentialId, versionId/targetId, commandKind, payloadRef, ecdsaStatus, mlDsaStatus, createdAt |
| Approval | id, versionId, organizationId, actorId, stage, decision, reason, signatureBundleId, transactionId |
| WorkOrder | id, projectId, specificationDocumentId, approvedVersionId, quantity, status, lotId, revision |
| Lot | id, displayCode, workOrderId, specificationVersionId, producedQuantity, qualityReportId, deliveryIds, revision |
| QualityReport | id, lotId, documentVersionId, result, verifiedBy, signatureBundleId, transactionId, revision |
| Delivery | id, lotId, documentVersionId, deliveredQuantity, recipientOrgId, status, receiptId, decisionId, previousDeliveryId, revision |
| DeliveryReceipt | id, deliveryId, actorId, receivedAt, transactionId |
| DeliveryDecision | id, deliveryId, actorId, accepted/rejected, reason, signatureBundleId, transactionId |
| Contract | id, projectId, workOrderId, requiredQuantity, requiredQuality, requiredRecipientOrgId, paymentRequestId |
| PaymentRequest | id, contractId, lotId, acceptedDeliveryId, acceptanceDecisionId, status=triggered, transactionId |
| Transaction | id, runId, command, actorContext, resourceKeys, expectedRevisions, idempotencyKey, phase, checkpoint, resumeRequired, failureCode, blockId |
| AuditEvent | id, runId, sequence, at, eventKind, actorRef, targets, outcome, reasonCode, transactionId, ledgerStatus, blockId, batchId |
| BlockRecord | id, height, previousBlockId, transactionIds, committedEventIds, orderedAt, committedAt, mockDigestRef |
| ProofBatch | id, eventIds, leafRefs, rootRef, pathsByEventId, anchorBlockId, state |
| DemoSession | runId, scenarioStartAt, logicalTick, nextIdSequence, nextEventSequence, catalogVersion |

ActorContext; actorId, organizationId, credentialId, projectId, commandKind ve hedef bağlarını kapsar. Kullanıcı rolü değiştirse de bekleyen işlemin bu alanları değişmez.

### 9.3 Snapshot ve ekran durumu ayrımı

DomainSnapshot: session, entities, transactions, auditEvents, blocks, proofBatches, networkAvailability, appliedOperationKeys.

Uygulanan PresentationState: selectedActorId, selectedScenario, textScale ve reduceMotion. Rota/filtre URL'de; açık pencere, son komut sonucu ve fullscreen görünümü ilgili bileşendedir. Recovery ve storage bilgisi RuntimeStatus store'undadır. Açık modal, animasyon karesi ve DOM öğesi persist edilmez.

Domain store Zustand persist kullanır. Presentation store kalıcı iş verisine karışmaz; ilk açılışta alt yüklenici ve Belge ve Yetki görünümü seçilir. Yenileme iş ilerlemesini korur; rol seçiminin başlangıca dönmesi veri kaybı değildir ve planın bilinçli tercihidir.

### 9.4 Şema tasarımında hata önleme

Komutlar kind alanıyla ayrışan union'dır. Durumlar serbest string yerine enum'dur. Her command handler exhaustive switch ile işlenir; bilinmeyen komut sessizce başarıya dönüşmez. Enum etiketleri Türkçe UI label tablosunda Record<Enum, Label> ile eksiksiz eşlenir.

Komut sonucunun hedef biçimi:

~~~ts
type CommandResult =
  | { kind: 'applied'; eventIds: string[] }
  | { kind: 'queued'; transactionId: string }
  | { kind: 'existing'; transactionId: string | null; eventIds: string[] }
  | { kind: 'denied'; code: DomainErrorCode; eventId: string | null };
~~~

Bu bir sözleşme örneğidir; DomainErrorCode ve ID tipleri uygulamada aynı şemalardan gelir. Toast'ın görünmesi komutun applied olduğu anlamına gelmez; queued sonucu bekliyor olarak sunulur.

## 10. Başlangıç verisi, belgeler ve kimlikler

### 10.1 Sabit katalog

| İç kimlik | Görünen karşılık | Başlangıç |
|---|---|---|
| project-k17 | Proje K-17 | Aktif |
| org-subcontractor | Alt yüklenici | Üretim ve belge gönderimi |
| org-prime | Ana yüklenici | Teknik inceleme ve teslim kabulü |
| org-authority | Proje otoritesi | Son onay ve yetki yönetimi |
| actor-engineer | Üretim mühendisi | Geçerli alt yüklenici yetkisi |
| actor-engineer-backup | İkinci üretim mühendisi | İptal dalından sonra aynı rolün geçerli alternatifi |
| actor-reviewer | Teknik/kalite sorumlusu | Geçerli ana yüklenici yetkisi |
| actor-authority | Proje yetkilisi | Geçerli otorite yetkisi |
| actor-auditor | Denetçi | Proje geçmişine sınırlı okuma |
| actor-outsider | Yetkisiz personel | K-17 belge içeriğine erişemez |
| doc-specification | Teknik Şartname | v1.0 aday; yürürlükte sürüm henüz yok |
| version-spec-1-0 | Teknik Şartname v1.0 | Hazır; bütünlük kontrolü bekler |
| template-spec-revised | Hazır düzeltilmiş şartname metni | Revizyon oluşunca bağlanır |
| work-order-017 | 10 sensör modülü iş emri | Teknik onay bekliyor |
| lot-017 | PARTİ-017 | Henüz üretilmiş kayıt yok; kimliği ayrılmış |
| contract-k17 | Tedarik sözleşmesi | Yürürlükte; üç koşul henüz tamamlanmadı |

İkinci mühendis yeni bir iş rolü değildir; yetki iptalinden sonra devam edebilmek için aynı rolde hazır alternatif profildir. Tam görünen kurum/kişi adları ilk tasarımda seçilebilir; kimlikler değişmez.

### 10.2 Fikstür üretim kuralları

- Seed nesnesi her reset'te yeniden üretilir; modül seviyesindeki katalog mutate edilmez.
- Kurum, belge ve şablon kataloğu salt okunurdur.
- Başlangıçta Approval, Lot, DeliveryDecision ve PaymentRequest tabloları boş olmalıdır.
- Hazır kalite/teslim metni katalogda bulunur; belge örneği yalnız ilgili aşamada iş kaydıyla ilişkilendirilir.
- Değiştirilmiş şartname, normal şablonun ayrı içerik varyantıdır. Original ve tampered aynı içerik özetiyle gösterilmez.
- Sözleşme önceden yürürlüktedir; sözleşmeyi yeniden imzalatma akışı eklenmez.
- Seed testi miktar, rol, sürüm, kurum ve tablo referanslarının tamamını kontrol eder.

### 10.3 Kimlik ve zaman üretimi

Seed entity kimlikleri sabittir. Yeni command, transaction ve event kimlikleri runId + tür + artan sayaçtan türetilir. Sayaçlar snapshot'ta saklanır; render sırasında ID üretilmez. runId yalnız yeni oturum/reset sınırında oluşturulur; bu rastgele oturum kimliği mock belge özeti değildir.

Görünen işlem numaraları kısa olabilir; iç kimlik korunur. Event sıra numarası esas sıralamadır. Aynı milisaniye veya yerel saat değişimi kayıt sırasını bozmaz.

Senaryo başlangıç zamanı oturumda saklanır; credentials bu zamana göre geçerlidir. Saf kurallar Date.now çağırmaz. Her mantıksal olay logicalTick ilerletir. Görsel süre, senaryo olay zamanı ve gerçek tarayıcı performansı ayrı değerlerdir.

### 10.4 Belge ön izlemesi

İlk sürümün belge görüntüsü HTML'dir: başlık, belge numarası, sürüm, düzenleyen kurum, proje, içerik bölümleri ve teknik tablo. Bütün alanlar seçilen DocumentVersion ve aynı katalogdan gelir.

React metin render eder; raw HTML/unsafe HTML kullanılmaz. Şablon sahibi, incelenen sürüm ve onay durumu görünür. Ön izleme penceresinin üstündeki sürüm ile içerik içindeki sürüm aynı seçiciden gelir.

PDF eklenirse uygulamayla paketlenir, bağlantı doğru base path üzerinden çözülür ve ön izleme başarısızlığında aynı HTML içerik kullanılabilir. Statik PDF'nin içine sonradan verilmiş onay varmış gibi sabit damga basılmaz.

Olumsuz örnek seçiminde onaylı DocumentVersion'ın asıl içeriği değiştirilmez. İncelenen varyant ve özetler Verification/operation bağlamında tutulur. Gönderme komutu tam olarak seçilen içerik varyantına ait başarılı doğrulamayı arar; original için alınmış sonucu tampered içeriğe uygulayamaz. Varyant değiştirilince bekleyen işlem kendi yakalanmış içeriğini korur, yeni seçim eski imzayı veya üretim dayanağını yeniden yazmaz.

## 11. Rol, yetki ve görünürlük matrisi

| İşlem | Alt yüklenici | Ana yüklenici | Otorite | Denetçi | Yetkisiz |
|---|---|---|---|---|---|
| K-17 genel durumu | Evet | Evet | Evet | Evet | Sınırlı |
| Şartname içeriği | Yetkiyle | Yetkiyle | Yetkiyle | Politikanın izin verdiği kapsam | Hayır |
| Şartnameyi imzala/gönder | Evet | Hayır | Hayır | Hayır | Hayır |
| İlk kurum onayı/revizyon/ret | Hayır | Doğru aşamada | Hayır | Hayır | Hayır |
| Son kurum onayı/revizyon/ret | Hayır | Hayır | Doğru aşamada | Hayır | Hayır |
| Revizyonu hazırla | Evet | Hayır | Hayır | Hayır | Hayır |
| Üretim/kalite/sevkiyat | Evet | Hayır | Hayır | Hayır | Hayır |
| Teslim al/kabul et/reddet | Hayır | Evet | Hayır | Hayır | Hayır |
| Yetki iptal et | Hayır | Hayır | Evet | Hayır | Hayır |
| Denetim geçmişi | Kendi kapsamı | Kendi kapsamı | Proje kapsamı | Proje kapsamı | Sınırlı ret sonucu |
| Ağın genel durumu | Evet | Evet | Evet | Evet | Hassas ayrıntısız |

Rol tek başına yeterli değildir. Guard sırası: aktör/kurum var mı → tanınan issuer → proje üyeliği → credential geçerliliği/iptali → gereken izin → hedef kurum/versiyon → süreç ön koşulları.

Demo sunum kontrolleri olan rol seçimi, senaryo seçimi, ağ kesintisi ve reset iş rolü yetkileriyle karıştırılmaz. Bunlar sunum yapanın kullandığı araçlardır; bir kurumun gerçek yetki kazanması gibi audit'e yazılmaz.

### 11.1 Erişim bağlamı

Yetki doğrulama sonucu actor + credential revision + project + document version + erişim amacıyla bağlıdır. Başka aktöre veya sürüme taşınmaz. Profil değişince açık hassas panel yeniden değerlendirilir; yeni profil yetkisizse içerik kapatılır.

ZK görünümü izin verilen claim sonuçlarını gösterir. Tüm credential, diğer proje üyelikleri veya ilgisiz kişisel bilgiler kanıt paneline taşınmaz. AUDIT aktör ayrıntılarını kendi politikasıyla sınırlar.

Denetçi için varsayılan: kayıt ilişkileri, karar veren kurum ve izinli aktör etiketi görülebilir; bütün belge içeriği veya bütün credential otomatik açılmaz. URL'ye versionId yazılması içerik guard'ını atlatmaz.

Gerçek auth bulunmadığından bu kontroller demo davranışıdır; tarayıcıya gönderilen hazır içerik gerçek bir güvenlik sınırıyla korunmuş sayılmaz.

## 12. Durumlar ve değişmez iş kuralları

### 12.1 Durum enum'ları

| Alan | İç değerler |
|---|---|
| integrity | unchecked, valid, invalid |
| signature component | missing, valid, invalid |
| reviewStatus | draft, awaiting_prime, awaiting_authority, approved, revision_requested, rejected, superseded |
| workStatus | awaiting_approval, ready, produced, completed |
| deliveryStatus | prepared, shipped, received, accepted, rejected |
| qualityResult | pending, passed, failed |
| transactionPhase | queued, validating, endorsed, ordered, committing, committed, waiting_network, rejected |
| ledgerStatus | local, pending, anchored |
| proofBatchState | pending, anchored |
| paymentStatus | triggered |

Belge imzası ve bütünlük sonuçları ayrı kayıtlar/bağlar üzerinden okunur; reviewStatus içine sıkıştırılmaz. Ağda committing görünmesi işin committed olduğu anlamına gelmez. resumeRequired fazdan ayrı boolean'dır; yenileme sonrası waiting_network olmayan bir işlem de devam bekleyebilir.

### 12.2 Her komutta korunacak invariant'lar

1. Bütün kesinleşmiş entity referansları katalog veya snapshot'ta karşılık bulur. Bekleyen kalite/ilk sevkiyat imzasının ayrılmış belge sürümü kimliği, yalnız 1.3 bölümündeki dar P4 kuralıyla commit'e kadar ertelenebilir.
2. Bir belgenin tek güncel aday sürümü ve en fazla bir yürürlükte sürümü vardır.
3. Onaylar sürüm/kurum/aşama bazında tekildir.
4. İlk kurum onayı olmadan son kurum onayı uygulanmaz.
5. Yeni sürüm eski Verification/Signature/Approval kayıtlarını kendi sonucu olarak kullanmaz.
6. Üretim başlarken yürürlükteki onaylı sürüm lot'a kopyalanır ve tarihî bağ değişmez.
7. Üretim olmadan kalite; uygun kalite olmadan sevkiyat; sevkiyat olmadan teslim alma; teslim alma olmadan kabul olmaz.
8. Teslim alma, teslim kabulü yerine geçmez.
9. Reddedilen teslim sözleşme koşullarına olumlu katkı yapmaz.
10. Miktar, proje, parti, alıcı ve dayanak sürüm birbirine uyar.
11. Aynı sözleşme için en fazla bir PaymentRequest vardır.
12. İş sonucu ve sonuç olayı aynı başarılı commit'te birlikte oluşur.
13. Eski runId'li callback güncel snapshot'ı değiştiremez.
14. Local/pending olaya kesinleşmiş blok kanıtı gösterilmez.
15. Rol/senaryo/rota değişimi iş verisini ilerletmez, silmez veya yeniden seed etmez.

Bu kontrollerin hepsini her render'da çalıştırmak gerekmez. Seed/hydration'da tam invariant denetimi, komut/commit'te etkilenen alan kontrolleri, testlerde tam durum denetimi yapılır.

## 13. Komut kataloğu ve tekilleştirme

### 13.1 Kullanıcı komutları

| Komut kind | Hedef ve yük | Ağ / sonuç |
|---|---|---|
| VERIFY_ACCESS | versionId, purpose | Yerel karar + erişim olayı |
| VERIFY_INTEGRITY | versionId, contentVariant | Yerel Verification + olay |
| SUBMIT_SPECIFICATION | versionId, verificationId, contentVariant, signatureFixture | Hibrit kontrol + ağ işlemi |
| APPROVE_SPECIFICATION | versionId, approvalStage | Hibrit imza + ağ |
| REQUEST_REVISION | versionId, reason | Yetkili kurum kararı + ağ |
| REJECT_SPECIFICATION | versionId, reason | Yetkili kurum kararı + ağ |
| CREATE_REVISION | documentId, previousVersionId | İlgili ret/revizyon kararı sonrası yeni taslak + ağ |
| COMPLETE_PRODUCTION | workOrderId, quantity | Lot ve üretim kaydı + ağ |
| ATTACH_QUALITY_REPORT | lotId, templateId | Doğrulama/imza + ağ; sonuç rapordan |
| SHIP_DELIVERY | lotId, deliveryId veya null, deliveryTemplateId, quantity | İlk sevkiyatta kayıt oluşturur; düzeltmede hazırlanmış kaydı sevk eder; ağ |
| RECEIVE_DELIVERY | deliveryId | Teslim alma + ağ |
| ACCEPT_DELIVERY | deliveryId | Kabul, iş emri, koşullar ve gerekirse ödeme tetikleme kaydı + ağ |
| REJECT_DELIVERY | deliveryId, reason | Ret kararı + ağ |
| PREPARE_CORRECTED_DELIVERY | rejectedDeliveryId, correctedTemplateId | Eski kayda bağlı yeni teslim hazırlığı + ağ |
| REVOKE_CREDENTIAL | credentialId, reason | Otorite kararı + ağ |

VERIFY_ACCESS ve VERIFY_INTEGRITY senkron yerel domain komutlarıdır: AccessCheck/Verification ve ilgili olay tek güncellemede oluşur. UI kontrol adımlarını Motion ile açıklayabilir; bu animasyon iş sonucu üretmez veya sonucu değiştirmez. Ağ işlemi gerekmeyen bu adımlar için sahte blok veya ikinci bir async işlem motoru oluşturulmaz.

UI başarılı sonuç bayrağı göndermez; yalnız tanımlı fixture anahtarını seçer. İki imzanın sonucu ve hangi payload'a ait olduğu domain tarafından bu anahtar ve yakalanan komut bağlamından çıkarılır. verificationId'nin actor/version/contentVariant bağı ayrıca doğrulanır.

### 13.2 Sunum ve servis kontrolleri

SET_ACTOR, SET_SCENARIO, SET_NETWORK_AVAILABILITY, RESUME_TRANSACTION, RESET_DEMO, OPEN_ENTITY ve TOGGLE_FULLSCREEN iş onayı komutları değildir. Yazılabilir oturum ve geçerli hedef kontrolleri yine uygulanır. Ağ erişilebilirliği domain snapshot'ın sunum koşulları bölümünde tutulur.

VERIFY_AUDIT_PROOF salt okuma değerlendirmesidir; yeni Merkle kanıtı olayı üretip kendini tekrar ağaç içine sokmaz.

### 13.3 Tekilleştirme anahtarı

UI'ın iki tıklama için iki farklı random requestId üretmesi tekilleştirme sayılmaz. Business anahtarı runId + command kind + hedef ID + hedef business revision + karar aşaması üzerinden oluşur.

- Devam eden aynı anahtar: mevcut transaction döner; yeni olay/tx yok.
- Başarıyla uygulanmış aynı anahtar: önceki sonuç döner; iş yeniden uygulanmaz.
- Aynı hedefte çatışan farklı karar: RESOURCE_BUSY veya STATE_CONFLICT.
- Başarısız teknik deneme sonrası bilinçli yeni deneme: yeni attemptId; business anahtarının uygulanmış olup olmadığı tekrar kontrol edilir.
- Yeni sürüm ve düzeltilmiş teslim yeni hedef kimliği taşır.
- Kabulden türeyen ödeme için ikinci koruma: contract.paymentRequestId ve kabul bağı.

Başarısız erişim/teknik kontrolün bilinçli tekrar gösterimi yeni denetim olayı olabilir. Devam eden tek operation'a çift tıklama ise ikinci deneme oluşturmaz.

## 14. Ana iş akışının geçiş tablosu

| Ön durum | İşlem ve ön koşul | Kesinleşmiş son durum | Türetilen sonuç |
|---|---|---|---|
| Spec draft | Yetki + bütünlük valid + iki imza valid; alt yüklenici gönderir | awaiting_prime | Ana yüklenicinin bekleyen işi |
| awaiting_prime | Ana yüklenici onayı | awaiting_authority | Otoritenin bekleyen işi |
| awaiting_authority | Otorite onayı; önceki onay mevcut | approved | effectiveVersionId; iş emri ready |
| Kurum incelemesi | Yetkili kurum gerekçeli revizyon ister | revision_requested | Yeni taslak oluşturma açılır |
| Kurum incelemesi | Yetkili kurum gerekçeli ret verir | rejected | O sürümün onay yolu kapanır |
| revision_requested/rejected | Alt yüklenici hazır düzeltme içeriğiyle yeni sürüm oluşturur | Yeni version draft | Yeni doğrulama/imza/onay gerekir |
| Work ready | Alt yüklenici 10 adet üretimi tamamlar | Work produced; Lot oluşur | Onaylı sürüm lot'a sabitlenir |
| Lot produced | Hazır kalite raporu valid/imzalı ve passed | Uygun kalite kaydı | Sevkiyat mümkün |
| Uygun kalite | Alt yüklenici sevkiyatı başlatır | Delivery shipped | Teslim belgesi bağlanır |
| Delivery shipped | Ana yüklenici teslim alır | received | Kabul incelemesi açılır |
| Delivery received | Miktar, alıcı, kalite ve bütün dayanaklar uygun; kabul | accepted; Work completed | Sözleşme koşulları değerlendirilir |
| Koşullar tamam | Kabul commit'inin deterministik devamı | PaymentRequest triggered | Tek tetikleme kaydı ve AUDIT olayı |
| Delivery received | Ana yüklenici gerekçeli ret | rejected | Ödeme tetikleme kaydı yok |

**Ödeme tetikleme kaydı ayrı bir UI effect'iyle oluşturulmaz.** Kabul işleminin aynı atomik sonucunda koşullar değerlendirilir; uygunsa tetikleme kaydı ve ilgili olay da eklenir. Paneli açmak, filtre değiştirmek veya render almak tetikleme kaydı üretmez.

### 14.1 Revizyon davranışı

- Eski sürümün içeriği, imzası, kararları ve olayları korunur.
- candidateVersionId yeni sürüme döner; effectiveVersionId yalnız tam onayda değişir.
- İlk düzeltme v1.1 olur. Tekrar düzeltme istenirse aynı hazır düzeltme şablonu yeni revision ordinal ile v1.2, v1.3 olarak örneklenebilir; sürüm adı ondalık sayı hesabıyla üretilmez.
- Bu demoda revizyon dalı üretimden önce yürütülür. Üretime başlanmış parti için geçmiş şartnameyi değiştirme komutu sunulmaz.
- Eski sürüme bekleyen komut varsa güncel hedef kontrolünde reddedilir; eski imza yeni sürüme taşınmaz.
- Eski sürümü incelemek yalnız görüntü seçimidir, yeniden aday/yürürlükte sürüm yapmaz.

### 14.2 Teslim reddinden dönüş

PREPARE_CORRECTED_DELIVERY, reddedilen kaydı değiştirmeden previousDeliveryId ile yeni delivery oluşturur. Hazır düzeltilmiş teslim belgesi buna bağlanır. Yeni kayıt sevkiyat → teslim alma → kabul sırasını yeniden geçirir.

SHIP_DELIVERY ilk sevkiyatta deliveryId=null alır ve kaydı üretir. Düzeltme yolunda hazırlanan deliveryId verilir; prepared durumundaki o kayıt shipped yapılır. Hazır bir düzeltme varken başka kimlik üreterek lineage kaybedilmez.

Sözleşme miktarı aynı partinin alternatif teslim denemelerini toplayarak 20 göstermez. Koşullar geçerli kabul edilmiş teslim denemesinin miktarını esas alır. Reddedilen deneme denetimde kalır.

## 15. Ağ yürütücüsü ve bekleyen işlemler

### 15.1 Görsel topoloji

Üç kurum için peer temsilleri ve ayrı ordering service görünümü bulunur. Kurumsal kademe ile teknik düğüm rolü aynı alan değildir. Ağ modelinde hazır erişilebilirlik bilgisi vardır; gerçek TCP bağlantısı veya Fabric SDK çağrısı yapılmaz.

Demo politikaları:

| İş türü | Gerekli temsilî kurum düğümleri |
|---|---|
| Şartname gönderimi, üretim, kalite, sevkiyat, teslim | Alt yüklenici + ana yüklenici |
| Kurum inceleme/son onay kararları | Ana yüklenici + otorite |
| Yeni şartname revizyon kaydı | Alt yüklenici + ana yüklenici |
| Yetki iptali | Otorite + ana yüklenici |

Her kayıt işlemi ordering service erişilebilirliği de gerektirir. Bu açık demo politikasına all-required kontrolü uygulanır; ekranda gelişigüzel bir 2/3 veya BFT quorum formülü iddia edilmez. Kurum çalışanının kararıyla bu node politikası ayrı gösterilir.

### 15.2 Fazlar ve bekleme

Normal yol: queued → validating → endorsed → ordered → committing → committed.

1. queued: İşlem kabul edilmiş; iş sonucu henüz değişmez.
2. validating: Güncel yetki, hedef, imza ve süreç koşulları kontrol edilir.
3. endorsed: Tanımlı gerekli node temsilleri yanıt vermiştir.
4. ordered: Sıralama hizmeti aşaması gösterilir.
5. committing: Son kontroller ve kayıt hazırlığı; iş hâlâ bekler.
6. committed: Tek commit ile iş sonucu, audit ve blok ilişkisi oluşur.

Bağlantı yoksa waiting_network ve checkpoint saklanır. Başarısız yetki/imza/sürüm kontrolü rejected yapar; kesinti normalde teknik ret değil beklemedir.

Bağlantı geri geldiğinde kullanıcı Devam ettir seçebilir. Yürütücü validating aşamasından yeniden kontrol eder; eski endorsement sonuçlarını otomatik geçerli kabul etmez. Yeniden sıralama görselleştirilse bile transactionId aynı kalır ve ikinci iş sonucu oluşmaz.

### 15.3 Birden fazla bekleyen hedef

Tek bir bloke global FIFO tüm uygulamayı durdurmamalı. Yazma rezervasyonları business resourceKeys üzerindedir. Aynı belgeye iki karşıt karar engellenir; farklı credential üzerindeki iptal işlemi uygun ağ koşullarında yürüyebilir.

Örnek: alt yüklenici peer'i kapalıyken şartname işlemi bekler. Ana yüklenici ve otorite hâlâ açıksa yetki iptali kayda alınabilir. Bağlantı dönüşünde eski belge işlemi revoked credential nedeniyle reddedilir. Tam ağ kapalıysa iptal de kesinleşmiş gösterilmez; yerel durumla kayda geçmiş iptal taklit edilmez.

### 15.4 Timer sahipliği

- Tek runner oturuma aittir; ekranlara ait değildir.
- Her aktif tx için en fazla bir zamanlayıcı kaydı vardır.
- Timer callback runId, transactionId ve beklenen phase/checkpoint taşır.
- Callback çalışınca en yeni snapshot okunur; closure'daki eski state kullanılmaz.
- stop/dispose zamanlayıcıları ve subscription'ları temizler.
- Sıralama belirli ve test edilebilirdir; farklı timer sıraları çift commit üretemez.
- Sekme gizlendiğinde sunum adımları pause edilir; görünür olunca kontrol edilerek sürer. Uzun aradan sonra bütün adımlar tek karede atlanmaz.
- Hareket azaltma tercihi iş kurallarını değiştirmez.

Başlangıç görsel süreleri timings.ts içinde tek yerde belirlenir: UI geçişleri yaklaşık 150–250 ms; açıklayıcı ağ aşamaları yaklaşık 400–800 ms. Bunlar ürün tasarım başlangıcıdır, blockchain ölçümü değildir. Birim testlerde sanal scheduler zamanı kullanılır.

## 16. Atomik kesinleşme, tekrar deneme ve reset

### 16.1 Commit algoritması

1. runId doğru mu; işlem var mı; zaten committed/rejected mi kontrol et.
2. expected phase ve resume koşulunu kontrol et.
3. Yakalanmış actorContext'i güncel credential politikasıyla yeniden değerlendir.
4. Hedef sürüm ve business revision'ları kontrol et.
5. Gerekli node erişimini ve kayıt koşullarını kontrol et.
6. Aynı business operation daha önce uygulanmış mı kontrol et.
7. Yeni iş durumu, karar kayıtları, türetilen ödeme tetikleme kaydı ve domain olaylarını bellekte hazırla.
8. Blok ve batch ilişkilerini aynı sonuç nesnesinde kur.
9. Etkilenen invariant'ları doğrula.
10. Tek store güncellemesiyle snapshot'ı değiştir; ardından görünüm yeni durumu okur.

Bu adımlar arasında await yoktur. Zamanlama commit'in dışında kalır. Herhangi bir ön koşul bozulduysa yarım business mutation bırakılmaz; gerekiyorsa ret olayı ayrı sonuç olarak eklenir.

Kalıcı yazma başarısızlığı işin tarayıcı belleğinde uygulanmasını geri almaz. Saklama durumu kullanıcıya bildirilir; sonraki yenilemede kayıp olabileceği açık olur. Store sonucu ile storage başarısını tek başarı bayrağında birleştirme.

### 16.2 Çakışma kontrolü

expectedRevisions yalnız okunan/değiştirilen business aggregate'leri kapsar. Her audit olayı arttığında bütün bekleyen işlemleri geçersiz yapan global revision kullanılmaz.

Credential değişikliği doğrudan güncel yetki kontrolüyle yakalanır. Belge işlemine credential için yazma rezervasyonu verilmez; aksi durumda bekleyen işlem yetki iptalini engeller.

Üretim ve kabul komutları bağlı iş emri/lot/contract kaynaklarında gereken rezervasyonları birlikte alır. Rezervasyon alma senkron tek güncellemedir; çakışmada hiçbir kısmi rezervasyon kalmaz.

### 16.3 Reset sırası

1. Yeni komut kabulünü kısa süreli durdur.
2. Runner'ı durdur ve eski callback'leri dispose et.
3. Yeni runId ve yeni seed oluştur; eskisinin array/nesne referanslarını kullanma.
4. Domain store verisini değiştir; action fonksiyonlarını silen replace=true kullanma.
5. Presentation store'u başlangıç seçimlerine döndür; açık modal ve eski işlem seçimini temizle.
6. Yalnız QUANTURA storage anahtarını yeni seed ile değiştir; localStorage.clear çağırma.
7. Router'ı Genel Bakış'a götür; runId ile ana görünüm yerel formlarını sıfırla.
8. Runner'ı yeni oturuma bağla ve komutları aç.

Aynı event loop'a zaten girmiş eski callback runId kontrolünde etkisiz kalır. Reset sonrası React exit animasyonu eski belge içeriğini yeni role göstermemeli; yetki değişimi/reset hassas görünümü hemen kaldırır.

## 17. Denetim, blok ve Merkle gösterimi

### 17.1 Olay kataloğu

Asgari olaylar: access_granted, access_denied, integrity_passed, integrity_failed, signature_failed, specification_submitted, prime_approved, authority_approved, revision_requested, specification_rejected, revision_created, production_completed, quality_report_attached, delivery_shipped, delivery_received, delivery_accepted, delivery_rejected, corrected_delivery_prepared, payment_requested, credential_revoked, transaction_rejected.

Ağ fazlarının her animation frame'i audit olayı değildir. Faz ilerlemesi Transaction içinde gösterilir; timeline iş açısından anlamlı olayları içerir.

### 17.2 Yerel olay ve ortak kayıt

Yerel erişim/başarısız kontrol olayı başlangıçta ledgerStatus local/pending, blockId null olur. Bir sonraki başarılı kayıt işlemi, henüz gruba alınmamış ilgili olaylarla kendi sonuç olaylarını tek batch içinde gruplayabilir.

Batch'in eventIds sırası sabittir. Aynı commit bloğunda bu batch'in kök referansı temsil edilir. Böylece ret olayının sonradan kayda bağlanması, reddedilen işin başarılı olarak uygulandığı anlamına gelmez.

Bir daha başarılı commit olmazsa olay yerel/pending kalabilir. AUDIT bu durum için kesinleşmiş kayıt bütünlüğü sonucu göstermemelidir.

### 17.3 Merkle temsilinin sözleşmesi

- Gösterim gerçek kriptografik hash hesaplaması değildir; eventIds'den oluşturulan kararlı bir ağaç tanımıdır.
- Yaprak referansı ilgili event ID'ye; ara düğüm referansı sıralı çocuklarına; root aynı batch'e bağlıdır.
- Reference değerleri batch oluşturulurken belirlenip saklanır veya aynı girdiden deterministik üretilir; render'da değişmez.
- Tek yaprak root olabilir; tek sayılı seviyede son yaprağın eşlenmesi gibi seçilen kural sabitlenir ve test edilir.
- Path descriptor her adımda sibling ref + left/right yönü taşır.
- Tree yaprağına sonradan atanacak blockId/batchId eklenmez; root → event → block → root döngüsü kurulmaz.
- UI'da doğrulama, descriptor ve kayıt ilişkilerinin beklenen eşleşmesini gösterir; gerçek kriptografik güvence ölçümü değildir.
- Ağaç gösterimi event'in gerçek dünyada doğru olduğunu, bütün olayların yakalandığını veya güvenilir TSA zamanını kanıtladığı iddiasına dönüşmez.

Belge/sürüm/parti/transaction/event/batch/block linkleri aynı kimliklerle açılır. Arama sadece görünen kısa numaraya bağlı kalmaz; hedef kimlik kaybolmaz.

## 18. Kalıcılık, hydration ve sekme davranışı

### 18.1 Saklama formatı

Tek anahtar: quantura-demo:domain. Persist zarfı sürüm ve state taşır. Sürüm için tek SCHEMA_VERSION sabiti kullanılır. catalogVersion ayrıca snapshot içindedir; değişen fixture kataloğunun eski referansları bozması kontrol edilir.

Saklananlar: DomainSnapshot ve yeniden başlatılabilir transaction bilgisi. Saklanmayanlar: store action'ları, UI callback'leri, tam PDF içeriği, timer handle, seçici cache'i, ölçülmüş DOM, fullscreen durumu ve hata stack'leri.

### 18.2 Validated storage adaptörü

Varsayılan createJSONStorage verinin iş şemasını doğrulamaz. Burada custom PersistStorage adaptörü kullanılır. JSON.parse çıktısı unknown kabul edilir; zarf, sürüm ve doğru sürümün şeması kontrol edilir. [Zustand persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist)

Adaptörün okuma sırası:

1. Saklama API'sine erişim hatası → bellek modu.
2. Anahtar yok → seed ile başla.
3. Bozuk JSON/zarf → recovery; mevcut ham kayıt sessizce ezilmez.
4. Desteklenen eski sürüm → o sürümün şemasını doğrula, saf migration çalıştır, güncel şemayı doğrula.
5. Bilinmeyen ileri sürüm → recovery; veri tahmin edilerek birleştirilmez.
6. Güncel sürüm → şema, katalog bağı ve invariant'ları kontrol et.
7. Yalnız geçerli current snapshot store'a verilir.

Migration'ın tek sahibi infrastructure/storage/migrations.ts olur. Adaptör güncel zarfı döndürdüğü için ayrıca middleware içinde ikinci ve farklı migration yazılmaz. Persist version aynı SCHEMA_VERSION'dır. Schema değişikliğinde desteklenecek eski sürüm bilinmiyorsa dönüşüm uydurmak yerine açık sıfırlama yolu sağlanır.

### 18.3 Hydration kontrolü

persist skipHydration true; bootstrap rehydrate işlemini tek kez yürütür. Kayıt yüklenmeden runner veya kullanıcı komutu çalışmaz. Store'un fonksiyonları güncel uygulamadan gelir; persisted veriden action kabul edilmez. Merge yalnız doğrulanmış domain alanını değiştirir.

Yazma kapısı hydration bitene kadar kapalıdır. Bozuk/ileri sürüm recovery görünürken eski kayıt startup veya UI güncellemesiyle ezilmez. Kullanıcı sıfırlamayı seçerse yeni seed yazılır.

### 18.4 Kısmi işlemden devam

Reload sonrası committed kayıt tekrar uygulanmaz. Pending işlemlerde timer yeniden yaratılmadan resumeRequired true olur. Devam ettir actorContext'i değiştirmez; güncel yetki/versiyon kontrolleri yapılır. Tamamlanmış ağ fazları bilgi olarak kalabilir; yeniden kontrol sonucu beklenen yeni fazı belirler.

Yalnız sayfayı açmak ödeme tetikleme kaydı veya başka domain olayı üretmez. Storage yeniden yüklenince sayaçlar snapshot'tan alınır, yeniden sıfırlanmaz.

### 18.5 Saklama hataları

Quota/security/serialization sorunları ayrı kodlarla yakalanır. Hata mesajı kısa ve kullanıcı işine dönüktür: ilerleme bu oturumda kullanılabilir, yenilemede korunmayabilir. Her phase'te tekrar tekrar toast gösterilmez.

Mantıksal state değişimlerinde yazılır; animasyon karesinde yazılmaz. Aynı serialize edilmiş snapshot için gereksiz tekrar yazma adaptörde atlanabilir. Başarısız yazma yeni business işlem üretmez.

### 18.6 İki sekmenin birbirini ezmesini önleme

Kapsam ortak çok kullanıcılı çalışma değildir. Aynı origin'de yanlışlıkla açılan iki sekmenin aynı anahtara yazmasını önlemek için küçük bir storage lease kullanılır:

- Desteklenen güvenli ortamda Web Locks ile quantura-demo:writer adına exclusive, ifAvailable kilit alınır.
- Kilidi alan sekme tek yazıcıdır; kilit sayfa yaşamı boyunca tutulur.
- Kilit alamayan sekme okunur görünümde kalır; runner/domain komutu/storage yazması başlamaz.
- Diğer sekme kapandığında Devam et seçeneği yeniden kilit ister; **yeni kilitten sonra son snapshot tekrar okunur**, eski ekran verisi yazılmaz.
- Web Locks yoksa snapshot okunabilir ama kalıcı yazma devre dışı tutulur; bellek moduyla çalışılır.
- Kilidin ömür boyu açık Promise'ını bootstrap'ta await ederek render engellenmez; kilit edinme sonucu ile kilit ömrü ayrı yönetilir.
- force/steal ile başka sekmenin kilidi alınmaz.

Bu mekanizma dağıtık auth veya cihazlar arası eşzamanlama değildir. [Web Locks API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API)

## 19. Router ve ekranlar arası bağlar

### 19.1 Rota sözleşmesi

| Rota | Ekran | Beklenen hedef |
|---|---|---|
| / | Genel Bakış | Aktif proje, bekleyen işler, ana hikâye |
| /identity | ID | Aktif profil ve credential |
| /sign | SIGN | Seçili senaryonun iş listesi |
| /sign/documents/:documentId | Belge ayrıntısı | Query ile version; yoksa candidate/effective kuralı |
| /sign/lots/:lotId | Üretim/teslim ayrıntısı | Aynı lot ilişkileri |
| /sign/contracts/:contractId | Sözleşme | Dayanaklar ve ödeme tetikleme kaydı |
| /audit | AUDIT | Query ile hedef filtresi ve event |
| /network | Ağ | Query ile transaction |
| * | Bulunamadı | Genel Bakış'a dönüş |

Beş ana menü korunur; belge, parti ve sözleşme SIGN altındaki ayrıntılardır. Yeni üst seviye modül yaratılmaz.

BrowserRouter tek yerde app/router.tsx içinde kurulur. Domain katmanı navigate çağırmaz. routes.ts rota üreticileri bütün entity linklerinde kullanılır; URL string'leri ekranlarda ayrı ayrı kurulmaz.

### 19.2 URL ve store sorumluluğu

- Kaynak ekran/ayrıntı URL'de; profil ve senaryo seçimi presentation store'da.
- Geri/ileri gezinme iş durumunu geri almaz.
- Senaryo seçimi filtre/çalışma görünümünü değiştirir; seed yüklemez.
- Ekran değişirken işlem devam eder; ilerleme küresel işlem göstergesinde bulunur.
- Geçersiz ID kontrollü bulunamadı; geçersiz yetki kontrollü erişim reddi üretir.
- Başka belgeye ait versionId aynı route'a takılırsa içerik açılmaz.
- Reset sonrası eski detay URL'si Genel Bakış'a döner.
- Kimliği olmayan başlangıç lot'una zorla gidilirse henüz üretim yok görünür; uydurma tamamlanmış lot gösterilmez.

Hosting alt klasör kullanıyorsa Vite base, BrowserRouter basename, varlık yolları ve test baseURL birlikte değiştirilir. BrowserRouter yayınında doğrudan /audit veya belge rotası için SPA fallback gerekir. Hosting bunu sağlayamıyorsa HashRouter bilinçli kararla değerlendirilir; iki router aynı uygulamaya eklenmez.

## 20. Ekran ve bileşen sözleşmeleri

### 20.1 Ortak uygulama kabuğu

AppShell: ürün adı, beş ana menü, aktif proje, rol seçici, senaryo seçici, global işlem göstergesi, tam ekran ve reset erişimi. Mobil/dar görünümde menü katlanabilir; ana işlem düğmesi içerik dışında kalmaz.

RoleSelector yalnız selectedActorId değiştirir. ScenarioSelector yalnız selectedScenario değiştirir. ResetButton merkezi reset'i çağırır. NetworkAvailabilityControl yalnız tanımlı node erişimini değiştirir. Bu bileşenler bağımsız seed kopyaları tutmaz.

### 20.2 Ekran bazında okuma ve yazma

| Ekran | Okuduğu veri | Kullanıcının yaptığı işlem | Kabul koşulu |
|---|---|---|---|
| Genel Bakış | Proje, bekleyen işler, lot/contract özetleri | Bekleyen işi aç, rol/senaryo seç | Sayaçlar ilgili kayıtlarla birebir tutarlı |
| ID | Actor, credential, claim sonucu, iptal durumu | Yetkimi doğrula; otoritede iptal et | Yetki sonucu doğru aktör/hedefe bağlı |
| SIGN / belgeler | Document, version, verification, signature, approval | Ön izle, doğrula, gönder, onay/revizyon/ret | Pending ile onaylı ayrılır |
| SIGN / üretim | WorkOrder, onaylı spec, lot, quality | Üret, hazır kalite raporunu ekle | Kullanılan sürüm ve miktar görünür |
| SIGN / teslim | Lot, delivery, receipt, decision | Sevk et, teslim al, kabul/ret, düzelt | Her adımın ön koşulu uygulanır |
| SIGN / sözleşme | Contract, geçerli teslim, kalite, kabul, tetikleme kaydı | Dayanakları aç | Koşullar elle açılıp kapanmaz |
| AUDIT | İzinli events, tx, block, batch | Filtrele, ayrıntıyı ve kayıt bağını aç | Uçtan uca aynı hedef kimlikleri |
| Ağ | Topoloji, availability, transaction phase | İşlemi seç, kesinti göster, devam ettir | Animasyon gerçek demo fazıyla eşleşir |

### 20.3 Paylaşılan bileşenler

- StatusBadge: enum ve label map; bütünlük/iş onayı/ağ için ayrı badge türleri.
- EntityLink: entity türü + ID → routes.ts üzerinden link.
- OperationFeedback: queued/applied/existing/denied sonucuna uygun metin.
- DocumentPreview: yalnız doğrulanmış sürüm view model'i; kendi store mutation'ı yok.
- SignaturePanel: iki bileşenin durumları, imzalayan, hedef bağlamı.
- ApprovalTimeline: aynı sürüme ait sıralı kararlar.
- ContractConditionList: selector'ın hesapladığı koşullar ve dayanak linkleri.
- TransactionProgress: network phase ve bekleme nedeni; timer kurmaz.
- AuditTimeline: sequence sıralaması, kapsam filtresi, olay ayrıntısı.
- EmptyState: henüz oluşmamış kayıt ile bozuk/erişilemeyen kaydı ayırır.

### 20.4 UI eylem standardı

1. Bileşen saf selector'dan koşulları ve kullanılabilir eylemleri alır.
2. Kullanıcı tıklaması command facade'a gider.
3. Facade o andaki aktör/credential/hedef bağlamını yakalar.
4. Domain kontrolleri tekrar yapar; disabled düğmeye güvenilmez.
5. Sonuç structured result olarak döner; UI uygun geri bildirim verir.
6. queued işlemlerde buton ve panel bekleyen duruma geçer.
7. Başarı, ilgili domain sonucunun oluşmasıyla gösterilir.

Ret/revizyon nedenleri trim edilir, boş kabul edilmez ve makul bir uzunlukla sınırlanır. Kullanıcının girdiği metin raw HTML olarak gösterilmez. Yanlış rolde action disabled ise neden metni okunabilir olmalıdır; tooltip tek bilgi kaynağı olmaz.

Rol değişirken eski role ait onay formu kapatılır veya yeni yetkiyle yeniden kurulur. Bekleyen transaction'ın kimliği/aktörü korunur. Aynı kararı karşıt role geçerek ikinci kez imzalama yolu açılmaz.

## 21. Görsel sistem, akıcılık ve erişilebilirlik

### 21.1 Tasarım kararları

P1'de seçilen yön: #112e32 koyu petrol gezinme alanı, #f4f6f6 çalışma zemini, beyaz belge yüzeyleri ve yeşil/kehribar durum ayrımı. Geist Variable fontu yerel paketlenir. Bu ilk görsel karar geliştirici varsayımıdır; kullanıcı geri bildirimine açıktır. P7'de ortak tema, metin büyütme, responsive düzen ve azaltılmış hareket geliştirildi; yerel sunum provası 1.7 ve çalışma kaydında, hedef cihaz/yayın provası P8'dedir.

Tema değişkenleri tek CSS kaynağında tutulur: surface, background, foreground, muted, border, primary, success, warning, destructive, focus-ring. Birden fazla tema zorunlu değildir; light/dark özelliği kendiliğinden eklenmez.

Tablolar, işlem çizelgeleri ve belge içeriği için tutarlı yazı boyutları seçilir. Uzun işlem numaraları kırpılabilir ama ayrıntıda tam değer erişilebilir olmalıdır. Türkçe karakterler ve ı/İ dönüşümleri test edilir.

### 21.2 CSS entegrasyon kuralları

- Tailwind class adları tam statik string olarak map'lerde bulunur; renk adı değişkenden birleştirilerek class üretilmez.
- Durum renkleri merkezi map'ten gelir; kırmızı/yeşil tek başına anlam taşımaz.
- SVG stroke/fill CSS değişkenlerinden beslenir.
- Modal, tooltip, dropdown ve app header z-index sırası tek yerde kararlaştırılır.
- shadcn portal/focus yönetimini ayrıca yazılmış ikinci focus trap ile çakıştırma.
- Özellikle Base UI kontrollü Select/Dialog değerleri undefined/null ve açılış/kapanış beklentileriyle denenir.
- Tarayıcı zoom ve scrollbar nedeniyle layout sıçramaları kontrol edilir.

### 21.3 Motion sınırları

AnimatePresence ve route geçişleri salt görseldir. onAnimationComplete business commit çağırmaz. İşlem fazı değiştikçe animasyon bunu izler. Bir SVG hattının animasyonu bitti diye belge onaylanmaz.

MotionConfig ve useReducedMotion ile hareket azaltma tercihi uygulanır. Ağ fazları metinle hâlâ görünür. Hızlı rol değişimi hassas eski görünümü exit animasyonunda tutmaz.

Sürekli hareket yalnız aktif işlemde bulunur. Hazır bekleme ekranında bütün düğümler sonsuz pulse yapmaz. Transform/opacity gibi uygun özellikler tercih edilir; ağır blur ve büyük alanların sürekli yeniden boyanması ölçülerek sınırlandırılır.

### 21.4 React ve Zustand render davranışı

Store'a bütün snapshot üzerinden gereksiz abone olunmaz. Tek alan veya kararlı entity referansı seçilir. Yeni array/object üreten selector doğrudan useStore snapshot'ına verilmez.

Örnek yaklaşım: documents tablosunun kararlı referansını seç → değişen referans üzerinden useMemo ile görünür satırları hesapla. useShallow küçük tuple/nesnelerde mevcut kararlı değerleri toplamak için kullanılır; içinde her okumada yeni nested array üreten selector'ı sihirli biçimde düzeltmez.

Store getter'larının render sırasında mutation yapması yasaktır. Üretilen sayaçlar ayrı state/effect zinciriyle eşitlenmez; veriden türetilir. [Zustand v5 geçiş notları](https://github.com/pmndrs/zustand/blob/main/docs/reference/migrations/migrating-to-v5.md)

### 21.5 Sunum ve erişilebilirlik kabulü

- 1366×768 ve 1920×1080 boyutları; ayrıca dar ekran ve %200 metin/zoom kontrolü.
- Klavyeyle menü, rol seçimi, modal, ana işlemler ve reset erişilebilir.
- Focus görünür; dialog başlığı ve açıklaması bulunur; Escape sonrası odak uygun yere döner.
- Tablo başlıkları semantic; ikon düğmelerinin accessible name'i vardır.
- İşlem bildirimi uygun live region ile duyurulur; her animasyon karesi duyurulmaz.
- Tam ekran kullanıcı etkileşimiyle istenir; reddedilirse normal görünüm çalışır.
- fullscreenchange gerçek durumu günceller; Escape sonrası düğme yanlış durumda kalmaz.
- Sunum metinleri uygulama dosyalarını, state şemasını veya import ayrıntılarını anlatmaz.

Fullscreen tarayıcı API'sinin destek ve izin koşulları kontrol edilir. [Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)

## 22. Hata sözlüğü ve kurtarma davranışları

| Hata kodu | Sebep | UI davranışı | İş verisine etki |
|---|---|---|---|
| ACTOR_NOT_FOUND | Bilinmeyen profil | Geçerli profil seçimine dön | Yok |
| ACCESS_DENIED | Rol/proje/izin uygun değil | İçerik kapalı, gerekçe görünür | Yerel ret olayı |
| CREDENTIAL_EXPIRED | Senaryo saatinde geçersiz | Yetki ekranına yönlendir | İş ilerlemez |
| CREDENTIAL_REVOKED | Yetki iptal edilmiş | Geçerli profil seçilebilir | Pending işlem reddedilebilir |
| TARGET_NOT_FOUND | Hedef ID yok | Bulunamadı görünümü | Yok |
| VERSION_MISMATCH | Komut eski/başka sürüme bağlı | Güncel sürüm linki | İş ilerlemez |
| INTEGRITY_FAILED | İçerik özeti uyuşmuyor | Original örneğe dönme yolu | İmza/onaya gönderim yok |
| SIGNATURE_INCOMPLETE | Bir imza eksik | Eksik bileşen görünür | Gönderim yok |
| SIGNATURE_INVALID | Bir imza geçersiz | Geçersiz bileşen görünür | Gönderim yok |
| PREREQUISITE_MISSING | Önceki aşama tamamlanmamış | Gereken adımın linki | Yok |
| RESOURCE_BUSY | Hedefte başka işlem var | Mevcut işlem linki | İkinci işlem yok |
| STATE_CONFLICT | Arada dayanak değişmiş | Yeniden değerlendirme | Yarım mutation yok |
| NETWORK_UNAVAILABLE | Gerekli node/orderer kapalı | Bekliyor + neden | Commit yok |
| DELIVERY_MISMATCH | Miktar/parti/alıcı uyuşmaz | İnceleme/ret yolu | Kabul/tetikleme yok |
| STORAGE_UNAVAILABLE | Tarayıcı saklamıyor | Bir kez kalıcılık bilgisi | Bellekte devam |
| STORAGE_INVALID | Bozuk JSON veya şema | Başlangıca dönüş seçeneği | Eski veri kendiliğinden ezilmez |
| STORAGE_VERSION_UNSUPPORTED | Yeni/bilinmeyen kayıt | Kontrollü kurtarma | Tahminî migration yok |
| TAB_READ_ONLY | Başka sekme yazıcı | Okuma + yeniden dene | Mutation/persist yok |
| UNEXPECTED_ERROR | Beklenmeyen uygulama hatası | ErrorBoundary ve yeniden deneme | Sessiz reset yok |

Hata kodları Türkçe mesaja tek yerde çevrilir. Teknik stack kullanıcıya basılmaz; geliştirme günlüğünde bulunabilir. Gerekçe gerekiyorsa hata sonucunda ilgili hedef/işlem kimliği bulunur.

ErrorBoundary render hatalarını karşılar; event handler ve async runner hataları kendi sınırlarında yakalanır. Beklenen domain reddi exception fırlatmak yerine CommandResult olarak döner. Yakalanan hata boş catch ile yutulmaz.

## 23. Ortam değişkenleri, varlıklar ve yayın uyumu

### 23.1 Ortam sözleşmesi

Varsayılan demo herhangi bir .env gerektirmeden açılır. API_URL, auth şifresi veya blockchain endpoint'i uydurulmaz.

Gerekirse VITE_APP_BASE gibi gizli olmayan ayar eklenir; tipi tanımlanır ve başlangıçta doğrulanır. Frontend VITE_ değerleri kullanıcıya giden paketin parçasıdır. .env içine gerçek parola/özel anahtar koymak güvenlik sağlamaz. .env.example yalnız gerçekten kullanılan alanları içerir. [Vite ortam değişkenleri](https://vite.dev/guide/env-and-mode)

Node yapılandırması process.env kullanabilir; src içindeki tarayıcı kodu import.meta.env kullanır. Bu iki ortamın tipleri ve gizli değerleri birbirine karıştırılmaz.

### 23.2 Varlık stratejisi

- Demo temel işleyişi uzak API, font CDN'i, görsel servisi veya üçüncü taraf oturuma bağlı değildir.
- Hazır metinler TypeScript kataloğunda; gerekli varlıklar uygulamayla paketlenir.
- Başlangıçta sistem fontu veya uygun lisanslı yerel font kullanılır; dış font isteği zorunlu değildir.
- public içindeki yollar base path ile çözülür; kaynak import edilen varlıklarda bundler URL'si kullanılır.
- Kodda C:\... gibi yerel bilgisayar yolu bulunmaz.
- SVG ağ kod ile çizilir; sürüklemeli ağ editörü veya 3D kütüphanesi eklenmez.
- Service worker/PWA başlangıç kapsamı değildir; önceden açılmamış linkin internetsiz çalışacağı söylenmez.

### 23.3 Yayın protokolü

1. Kullanıcının seçtiği hosting veya o aşamadaki site hosting akışı belirlenir.
2. Tek SPA'nın build komutu ve dist çıktı dizini sağlayıcıya doğru bildirilir.
3. Build ortamında gerekli devDependencies kurulmalıdır; yalnız runtime paketleri kurup Vite beklenmez.
4. Node/npm sürümleri yerel doğrulanan aileyle uyumlu olur.
5. BrowserRouter için alt rotalar index.html'e düşer; gerçek varlık hataları HTML ile maskelenmez.
6. HTTPS, base path, dosya MIME türleri ve asset URL'leri kontrol edilir.
7. index.html eski asset isimlerine takılmayacak cache politikasıyla sunulur; fingerprint'li varlıklar ayrı değerlendirilir.
8. Uygulama güncellendiğinde catalog/schema uyumu kontrol edilir; eski localStorage temiz tarayıcı testiyle karıştırılmaz.
9. Dışarıdan bağlantı hedef kitle için beklenmedik hesap/giriş gerektirmeden açılır.
10. Yayımlanan URL üzerinde ana akış ve reset tekrar doğrulanır.

vite preview geliştirme çıktısını kontrol etmek içindir; kalıcı üretim hosting servisi olarak planlanmaz. dist/index.html dosyasını file:// ile açmak yayın doğrulaması sayılmaz. [Vite statik yayın](https://vite.dev/guide/static-deploy)

## 24. Senaryodan koda izlenebilirlik

| Ürün senaryosu | Ana sorumlu | Komut / veri | Doğrulama |
|---|---|---|---|
| 1. Başlangıç ve rol | overview + app shell | Seed, presentation state | T01, T15 |
| 2. Yetki ve ZK görünümü | identity + permissions | VERIFY_ACCESS | T03, T04, T05 |
| 3. Belge/depolama görünümü | workflow/documents | DocumentVersion, preview | T06, T28 |
| 4. Bütünlük | document commands | VERIFY_INTEGRITY | T06 |
| 5. Hibrit imza | signatures + document commands | SUBMIT_SPECIFICATION | T07 |
| 6. Ağ kaydı | runner + transactions | Fazlar, commit, block | T08, T16 |
| 7. İlk kurum onayı | workflow/documents | APPROVE_SPECIFICATION prime | T09 |
| 8. Son kurum onayı | workflow/documents | APPROVE_SPECIFICATION authority | T09, T10 |
| 9. Üretim | workflow/production | COMPLETE_PRODUCTION | T10, T11 |
| 10. Kalite | workflow/production | ATTACH_QUALITY_REPORT | T11 |
| 11. Sevkiyat/teslim alma | workflow/delivery | SHIP/RECEIVE_DELIVERY | T12 |
| 12. Kabul/ret | workflow/delivery | ACCEPT/REJECT_DELIVERY | T12, T13 |
| 13. Ödeme tetikleme kaydı | domain commit + contracts | PaymentRequest | T02, T14 |
| 14. Denetim | audit + proof descriptor | Events, batch, links | T26, T27 |

T kodları aşağıdaki matrise aittir. Bir ekranın çizilmiş olması o senaryo maddesinin tamamlandığını göstermez.

## 25. Test planı ve gerçek kabul ölçütleri

### 25.1 Test katmanları

**Birim:** Saf permissions, geçişler, idempotency, contract koşulları, revision ve proof descriptor. Her test yeni seed üretir; global singleton kullanılmaz.

**Entegrasyon:** Store + command + runner + memory storage adaptörü. Sanal scheduler ve kontrollü context ile pending, reset, rehydrate, commit ve saklama hataları denenir. Test araçları production bundle'a eklenmez.

**E2E:** Gerçek derlenmiş UI ve üretim ön izlemesi. Profil değişimi, belge işlemleri, kötü durumlar, URL, refresh ve sunum kontrolleri kullanıcı eylemleriyle denenir. Domain store'u window'a açarak testin işi arkadan tamamlaması ana akış kanıtı sayılmaz.

### 25.2 Ayrıntılı test matrisi

| ID | Kontrol | Beklenen sonuç | Düzey |
|---|---|---|---|
| T01 | Temiz tarayıcı açılışı | v1.0 hazır; iş emri bekler; lot ve tetikleme kaydı yok | Seed + E2E |
| T02 | Bütün başarılı hikâye | Onaylı spec, tamamlanan iş emri, kabul edilmiş lot, tek tetikleme kaydı | Entegrasyon + E2E |
| T03 | Yetkisiz profille içerik açma | İçerik görünmez; ret nedeni/audit uygun | Birim + E2E |
| T04 | Proje/issuer/izin/geçerlilik varyantları | Her başarısız koşul doğru kodla reddedilir | Parametreli birim |
| T05 | Rol değişimiyle açık içerik | Eski role ait içerik yeni yetkisiz rolde kalmaz | E2E |
| T06 | Tampered → original | İlk kontrol başarısız; original için yeniden kontrol gerekir | Birim + E2E |
| T07 | ECDSA/ML-DSA eksik/geçersiz | Her bileşen tek başına başarısızken gönderim yok | Parametreli birim + E2E |
| T08 | Ağ fazları | Commit öncesi business sonuç yok; sonra tek kayıt | Entegrasyon |
| T09 | Onay sırası | Otorite önce onaylayamaz; doğru sırada tamamlanır | Birim + E2E |
| T10 | Revizyon ve eski komut | Yeni sürüm eski onayları almaz; üretim doğru yeni sürümü kullanır | Entegrasyon + E2E |
| T11 | Üretim/kalite ön koşulları | Onaysız üretim veya uygunsuz kaliteyle sevkiyat yok | Birim |
| T12 | Receipt ve acceptance | Teslim almak tetikleme kaydı yaratmaz; uygun kabul oluşturur | Entegrasyon + E2E |
| T13 | Teslim reddi ve düzeltilmiş deneme | Eski ret korunur; miktar iki kez sayılmaz | Entegrasyon + E2E |
| T14 | Çift kabul/tekrar tıklama | Tek karar, tek tetikleme kaydı | Birim + E2E |
| T15 | Rol/senaryo/rota değişimi | Ortak veri korunur; pending actor değişmez | Entegrasyon + E2E |
| T16 | Peer/orderer kesintisi | Bekleme; görünür neden; geçerli commit yok | Entegrasyon + E2E |
| T17 | Beklerken credential iptali | Uygun diğer node'larla iptal commit olur; eski iş sonra reddedilir | Entegrasyon + E2E |
| T18 | Tam ağ kesintisinde iptal | İptal de bekler; kayda alınmış gibi gösterilmez | Entegrasyon |
| T19 | Timer sürerken reset | Eski callback yeni seed'e yazamaz | Entegrasyon + E2E |
| T20 | Pending işlemde refresh | Son snapshot açılır; açık continue ve yeniden kontrol | Entegrasyon + E2E |
| T21 | Bozuk JSON/yanlış şekil | Recovery görünür; eski kayıt otomatik ezilmez | Entegrasyon + E2E |
| T22 | Eski/ileri şema | Desteklenen dönüşür; desteklenmeyen kontrollü kalır | Entegrasyon |
| T23 | Storage write/read exception | Beyaz ekran yok; bellek devamı ve tek bildirim | Entegrasyon + E2E |
| T24 | İki sekme | İkinci yazamaz; lease devrinde en yeni snapshot yüklenir | E2E |
| T25 | StrictMode/HMR/dispose | Çift timer, çift subscription veya çift sonuç yok | Entegrasyon + geliştirme gözlemi |
| T26 | Audit/entity linkleri | Spec → lot → delivery → acceptance → tetikleme kaydı zinciri aynı ID'ler | Entegrasyon + E2E |
| T27 | Batch ve proof path | Local event'e sahte anchor yok; anchored event doğru batch/path'te | Birim + E2E |
| T28 | Geçersiz route/version | Kontrollü hata; başka belgeye ait içerik sızmaz | E2E |
| T29 | Yayında deep link/refresh | /audit ve detay URL'leri doğru yüklenir | Yayın E2E |
| T30 | Klavye, modal, zoom | Kontroller erişilir; odak kaybolmaz | Tarayıcı/manuel |
| T31 | Reduced motion/fullscreen | İş akışı aynı; API reddi ve Escape doğru | E2E/manuel |
| T32 | Asset ve runtime hata takibi | Beklenmedik console error, pageerror ve asset 404 yok | E2E |
| T33 | Bitiş ve tekrar başlatma | Son durum tutarlı; reset ile aynı seed'e dönülür | E2E |
| T34 | Miktar ve dayanak uyuşmazlığı | Yanlış proje/parti/miktar/alıcıyla kabul yok | Parametreli birim |
| T35 | Hydration yazma kapısı | Hydration/recovery bitmeden yeni seed eski kaydı ezmez | Entegrasyon |
| T36 | Kaynak rezervasyonu | Çatışan karar engellenir; ilgisiz credential işlemi bloklanmaz | Entegrasyon |

### 25.3 Test yazım kuralları

- Beklenti implementation'ın kopyası değildir; önce iş sonucunu ve olmaması gereken yan etkiyi tanımlar.
- Birim test gerçek timer beklemez; scheduler/fake timer kontrollüdür.
- Tarayıcı testi sabit sleep yerine görünür durum veya hedef assertion bekler.
- E2E seçicileri öncelikle role/name/label kullanır; CSS class veya kırılgan sıra indeksleri kullanılmaz.
- Her E2E bağımsız browser context alır; özel storage testleri kontrollü başlangıç verisi yükler.
- Üretim ana akış testi public UI üzerinden gider; test amaçlı bypass prod'a eklenmez.
- Reddedilmiş işlem testi yalnız hata metnini değil, değişmemesi gereken downstream state'i de kontrol eder.
- Trace ve screenshot hata halinde tutulur; bütün geçmiş test çıktıları uygulamayla yayımlanmaz.
- Test komutunun exit code'u ve çalıştırılan test sayısı kaydedilir.
- Tarayıcı kurulmamışsa test atlandı denir; başarılı sayılmaz.
- Firefox gibi Chromium dışı bir tarayıcıda temel açılış/gezinme/ön izleme kontrol edilir.
- Gerçek jüri donanımı yoksa test edilen makine/boyut belirtilir; o cihazda çalıştı denmez.

### 25.4 Test çalıştırma sırası

İlgili iş paketi sırasında hedefli test → tip denetimi/lint → anlamlı build kontrolü. Tam akış bağlandığında geniş entegrasyon ve E2E. Yayından önce temiz kurulum/build ve tüm kritik yollar. Yayında deep link, ana akış, asset ve reset denemesi.

Başarılı kontroller yeni kod veya çözümlenmemiş risk yokken sebepsiz tekrarlanmaz. Bir failure sonrası neden düzeltilir ve ilgili alan yeniden doğrulanır; sorun testten çıkarılarak geçiş sağlanmaz.

## 26. Dosya bazlı yürütme sırası

Bu bölüm kodlama sırasında uygulanacak görev listesidir. P1–P8 üst planı korunur. Bağımsız modüller ancak sözleşmeleri hazırsa birlikte geliştirilebilir; kullanıcı ayrıca istemedikçe agent delegasyonu varsayılmaz.

### P1 — Çalışan temel ve ilk ön izleme

1. Ortam/versiyon envanteri ve mevcut dosya kontrolü.
2. package.json, lockfile ve temel React/Vite dosyaları.
3. tooling/paths, tsconfig kapsamları ve ESLint.
4. styles/index.css ve shadcn components.json; Base UI çıktısının denetimi.
5. main/app/router/routes ve AppShell.
6. Minimal katalog: proje adı, roller, ilk şartname metni.
7. Genel Bakış ve belge ayrıntısının gerçek örnek içerikle ilk sürümü.
8. Button/Dialog/Select/Router/Motion/Zustand uyum denemesi.

**Geçiş koşulu:** P1 sürüm tablosu dolu; tip/build geçiyor; ilk ürün görünümü tarayıcıda incelendi. Henüz bağlanmamış işlemler başarı bildirimi vermez. İlk ön izleme bu aşamada kullanıcıya gösterilir.

### P2 — Domain, store, yürütücü ve storage

**29 Eylül 2026:** Doğrulandı. Gerçek dosyalar ve uygulanan alt küme 1.1 bölümünde; geçiş koşullarının otomatik test karşılıkları çalışma kaydında.

1. domain/schemas/common, identity, documents, supply, contracts, ledger.
2. snapshot ve command union'ları; errors ve etiket eşlemeleri.
3. create-initial-state ve referans/invariant kontrolleri.
4. permissions, idempotency ve resource reservation.
5. submit-command, advance-transaction, commit-transaction çekirdeği.
6. create-domain-store ve presentation store; React'ten bağımsız test edilebilir fabrika.
7. scheduler/timings/create-runner; start/stop/dispose.
8. validated-storage, migration ve storage lease; bootstrap hydration kapısı.
9. Reset servisi ve pending refresh davranışı.

**Geçiş koşulu:** T01, T04, T08, T14'ün çekirdek tekilleştirme kısmı, T19–T25, T35–T36 için ilgili birim/entegrasyon karşılıkları geçer. Geçersiz geçiş business state'i değiştiremez. Uygulama yeniden açılabilir ve sıfırlanabilir.

### P3 — ID ve SIGN uçtan uca

**29 Eylül 2026 sonucu:** Tamamlandı; uygulama eşlemesi 1.2 bölümündedir. Son kesinleşme üretime hazır iş emri oluşturur. Sıradaki paket P4'tür.

1. identity ekranı, credential/claim view model'i ve içerik erişim kapısı.
2. DocumentPreview, depolama ayrıntısı, bütünlük kontrolü.
3. SignaturePanel ve dual signature fixture sonuçları.
4. SUBMIT_SPECIFICATION ve prime/authority approval handler'ları.
5. ApprovalTimeline, bekleyen işler ve temel audit/network görünümü.
6. Prime/authority rol geçişlerinin bağlı belgeyi açması.

**Geçiş koşulu:** T03, T05–T09 ve T15'in belge akışı kısmı geçer. Kullanıcı başlangıçtan onaylı şartnameye ulaşır; iş emri yalnız kesinleşmiş son onayla ready olur.

### P4 — Üretim, teslim, kabul ve sözleşme

**29 Eylül 2026 sonucu:** Tamamlandı; gerçek şema/komut/dosya karşılıkları 1.3 bölümündedir. Sıradaki paket P5.

1. WorkOrder/Lot görünümü; COMPLETE_PRODUCTION.
2. Hazır kalite raporu oluşturma/bağlama/doğrulama.
3. Teslim belgesi, sevkiyat ve receipt.
4. Kabul/ret kararları; contract conditions selector.
5. Kabul commit'inde tek PaymentRequest.
6. Sözleşme panelinden bütün dayanaklara navigasyon.

**Geçiş koşulu:** T02, T11–T14, T26'nın dayanak bağlantıları ve T34 geçer. İlk açılıştan sözleşme koşullarının tamamlanması ve tek otomatik tetikleme kaydına kadar ana hikâye kullanılabilir.

### P5 — AUDIT ve ağ anlatımı

**29 Eylül 2026 sonucu:** Tamamlandı. Güncel dosya, grup politikası, şema v3 ve doğrulama kaydı bölüm 1.4'tedir. Sonraki iş P6'nın kalan olumsuz dal ekranlarıdır.

1. Kapsam filtreli timeline ve event detail.
2. Blok/batch/proof descriptor bağları.
3. Ağ SVG'sinde kurum, peer ve ordering service yerleşimi.
4. TransactionProgress ve kontrollü faz animasyonları.
5. Audit → transaction → belge/lot bağlantıları.

**Geçiş koşulu:** T16'nın temel kesintisi, T26–T27 ve T32 geçer. Animasyon kimliği ekrandaki işlemle aynıdır; local event için anchor uydurulmaz.

### P6 — Olumsuz dallar ve doğru geri dönüş

**30 Eylül 2026 sonucu:** Tamamlandı; dosya/sözleşme eşlemesi 1.6 bölümünde. 135 otomatik test, tip/lint ve build geçti. T17'nin son tarayıcı kontrolü kullanıcı onayı sonrası tamamlandı; sonraki iş P7.

1. Yetkisiz profil ve tampered içerik seçimi.
2. Eksik/bozuk signature fixture seçimi.
3. REQUEST_REVISION, REJECT_SPECIFICATION ve CREATE_REVISION UI'ı.
4. Peer/orderer kesintisi, bekleyen işten devam.
5. REVOKE_CREDENTIAL, bekleyen işlemin yeniden kontrolü ve yedek profil.
6. Teslim reddi ve PREPARE_CORRECTED_DELIVERY.
7. Olumsuz dal → geçerli akış dönüşlerinin tamamı.

**Geçiş koşulu:** T06–T07, T10, T13, T16–T18, T28 ve T36'nın tüm ilgili yüzeyleri geçer. Hatalar sadece toast değildir; sonraki iş sonuçları gerçekten engellenir.

### P7 — Görsel bütünlük ve sunum akıcılığı

**30 Eylül 2026 sonucu:** Tamamlandı. Dosya ve davranış eşlemesi 1.7, gerçek tarayıcı sonuçları çalışma kaydında. 140 otomatik test, tip/lint ve üretim derlemesi geçti. Sonraki iş P8.

1. Tema/spacing/typography tutarlılığı; başlangıçta seçilen tasarım geliştirilir.
2. Ekran geçişleri, ağ hareketi ve gereksiz rerender kontrolü.
3. Dar ekran, iki masaüstü boyutu ve %200 okunabilirlik.
4. Klavye, focus, accessible labels ve reduced motion.
5. Fullscreen, işlem sırasında gezinme ve reset.
6. Yerel varlıklar, performans gözlemi ve görünür hataların giderilmesi.

**Geçiş koşulu:** T30–T33 geçer; hızlı geçişte eski içerik kalmaz; uzun işlem no-op/double-action yaratmaz. Ölçülen sorun varsa düzeltilir, tahminî performans rakamı sunulmaz.

### P8 — Temiz kurulum, son kontrol ve yayın

**30 Eylül hazırlık sonucu:** Temiz kurulum, 140 test, tip/lint ve build geçti; Vercel ayarları hazır. GitHub hedefi SweetieBirdX/Quantura; root `web`. Canlı yayın/URL kontrolü beklediğinden P8 bütünü kapatılmadı. Ayrıntılar 1.8 ve çalışma kaydında.

1. Temiz npm ci; versiyon kaydı ve lockfile kontrolü.
2. typecheck/lint/unit-integration/build.
3. Üretim preview üzerinde tüm kritik E2E.
4. Hosting/base/fallback/erişim kararı; provider gereksinimlerinin kontrolü.
5. Yetkilendirilmiş yayın işlemi ve gerçek URL kontrolü.
6. Temiz tarayıcı ve mevcut kayıtlı tarayıcı ile açılış.
7. Yayında T02, T29, T32, T33 ve seçilen kritik olumsuz yollar.
8. Tamamlananlar, test kanıtı, bilinen sınırlar ve prova kullanımının kaydı.

**Geçiş koşulu:** Link çalışır; yayımlanmış artifact doğrulanmıştır; yalnız yerel dev server sonucu üzerinden teslim yapılmaz.

## 27. Entegrasyon arızası teşhis rehberi

| Belirti | Önce kontrol edilecek | Yapılmayacak kısa yol |
|---|---|---|
| Alias editörde çalışıyor, build'de kırılıyor | Vite/TS/Vitest/shadcn aynı src yoluna mı bakıyor? | Relative importları rastgele çoğaltma |
| Invalid hook call | Tek React/DOM sürümü, duplicate React ve hook kuralları | React hook hatasını try/catch ile gizleme |
| Tailwind stilleri yok | Vite plugin, tek CSS girişi, tam class string'leri | Eski v3 config'i körlemesine ekleme |
| UI prop type hatası | Base UI/Radix seçimi ve üretilen bileşen tipi | as any ile asChild/render farkını örtme |
| Motion import bulunmuyor | motion kurulu mu, yol motion/react mı? | Aynı anda ikinci animasyon paketi kurma |
| Maximum update depth | Selector yeni array/object mi üretiyor? | StrictMode'u kapatma |
| Refresh ilerlemeyi siliyor | Hydration sırası, storage kapısı, schema/catalog kontrolü | Her mount'ta seed oluşturma |
| Reset sonrası eski olay geliyor | Runner dispose, runId ve phase kontrolü | Sadece ekran state'ini sıfırlama |
| Yetki iptal edildiği hâlde işlem bitiyor | Commit'te güncel credential yeniden okunuyor mu? | Sadece butonu disable etme |
| Üretim yanlış sürümü gösteriyor | Lot.specificationVersionId, candidate/effective ayrımı | UI'a sabit v1.0 yazma |
| İki ödeme tetikleme kaydı oluşuyor | Atomik kabul sonucu + contract unique bağı | Panel açılışındaki effect'e if ekleyip bırakma |
| Ağ beklemesi bütün uygulamayı kilitliyor | Global FIFO yerine resource reservation | Bekleyen işlemi otomatik başarılı sayma |
| E2E testleri Vitest'te hata veriyor | Test include/exclude ve expect importları | Failing dosyaları yorum satırına alma |
| Yerelde çalışan rota yayında 404 | SPA fallback, base/basename ve asset yolları | Bütün 404'lere kontrolsüz aynı HTML dönme |
| Yalnız Linux'ta import hatası | Dosya adı/import büyük-küçük harfi | İki farklı casing ile dosya üretme |
| Testler yanlış siteye bağlanıyor | Sabit port, webServer URL ve reuseExistingServer | Mevcut portu sorgulamadan sahiplenme |
| UI açılmıyor ama build başarılı | pageerror, boot/hydration, eksik varlık | Build başarısını kullanıcı akışı kanıtı sayma |

Teşhis sırası: hatayı yeniden üret → ilk gerçek hata mesajını bul → ilgili sözleşmeyi kontrol et → en dar düzeltmeyi yap → hedefli testi çalıştır → etkilenen genel denetimi tekrarla. Sorun karşısında plansız stack değiştirme.

## 28. Oturum kaydı, değişiklik disiplini ve tamamlanma

### 28.1 Her kodlama oturumunun başında

1. Kullanıcının son kapsam talimatını oku.
2. README'deki referans sırasını ve bu rehberin ilgili bölümlerini aç.
3. Çalışma dosyalarını incele; mevcut kullanıcı değişikliklerini koru.
4. Son kapanmış iş paketi ve geçerli test sonuçlarını belirle.
5. Sıradaki küçük, sınanabilir işi seç; önce bağımlılığını kontrol et.

### 28.2 Her iş paketinin sonunda kaydedilecekler

| Alan | Kayıt |
|---|---|
| İş paketi / alt iş | Pn ve somut çıktı |
| Durum | Başlamadı / sürüyor / doğrulandı / engelli |
| Değişen dosyalar | Gerçek yollar |
| Paket/config değişikliği | Paket/sürüm/gerekçe veya yok |
| Test/komut | Tam komut, exit code, gerekli sonuç özeti |
| Tarayıcı kanıtı | Denenen akış, boyut ve varsa görüntü/trace yolu |
| Bilinen eksik | Açık hata veya doğrulanamayan koşul |
| Sıradaki iş | Somut bir sonraki adım |
| Belge değişikliği | Güncellenen sözleşme ve gerekçe |

Bu kayıt geliştirme başladığında ayrı bir çalışma günlüğüne taşınabilir; bugünkü planın içine sahte tamamlanmış işler yazılmaz.

### 28.3 Değişiklik kuralları

- Package veya primitive değişince import, CSS, config ve test etkisi birlikte değerlendirilir.
- Schema değişince SCHEMA_VERSION/catalog uyumu, seed, migration ve test örnekleri birlikte kontrol edilir.
- Command değişince yetki, transition, audit, idempotency ve UI eylem eşlemesi birlikte güncellenir.
- Rota değişince routes.ts, entity linkleri, URL testleri ve hosting fallback gözden geçirilir.
- Yeni kurum/rol eklenince permissions ve endorsement politikalarının farklı eksenler olduğu korunur.
- Kod aynı işi iki yerde yapmaya başladıysa yeni kopya yerine ortak sorumluluk düzeltilir.
- Plan güncel koda uymuyorsa sessizce eski bırakılmaz; gerekçe ve sonuç kaydedilir.

### 28.4 Son teslim kontrol listesi

- [ ] Uygulama gerçek mock kapsamının dışına taşmadı.
- [ ] Tek paket yöneticisi ve kayıtlı, tekrar kurulabilir sürüm seti var.
- [ ] Bütün yapılandırmalar aynı import/alias ve modül sistemiyle çalışıyor.
- [ ] Tip denetimi, lint, kritik birim/entegrasyon ve E2E kontrolleri tamam.
- [ ] Başarılı ana hikâye ve bütün tanımlı olumsuz dallar kullanılabilir.
- [ ] Beş ekranın kimlikleri, durumları ve sayaçları aynı veriyle tutarlı.
- [ ] İmza, iş onayı, ağ kaydı, teslim alma ve kabul ayrımları korunmuş.
- [ ] Revizyonlar tarihî üretim ve onay kayıtlarını değiştirmiyor.
- [ ] Pending, çift tıklama, kesinti, iptal, refresh ve reset doğru.
- [ ] Kalıcılık hatası ve çoklu sekme davranışı sınandı.
- [ ] Demo başka bilgisayarda hazır belgelerle açılıyor.
- [ ] Yayın linki ve deep link davranışı gerçekten doğrulandı.
- [ ] Ana akış sonunda sözleşme koşulları sağlanıyor ve tek ödeme tetikleme kaydı otomatik oluşturuluyor.
- [ ] Kullanım/prova notu, bilinen sınırlar ve son test sonucu kayıtlı.

Bu liste bütün ürünün son teslimi içindir; P1'in tamamlanması bu maddelerin tümünün gerçekleştiği anlamına gelmez. Doğrulanmış P1 sonuçları çalışma kaydındadır.

## 29. Açık kararlar ve kanıt sınırı

| Karar | Varsayılan / izlenecek yöntem | Kapanacağı nokta |
|---|---|---|
| Tam paket sürümleri | Registry + peer/engine + kurulum/build denemesi | P1 |
| UI temeli | Yeni proje için Base UI; mevcut farklı iskelet varsa incele/kaydet | P1 |
| Görsel tema ve font | Okunabilir kurumsal çalışma ekranı; ilk ürün ön izlemesinde somutlaşır | P1 |
| Görünen kurum/kişi adları | Kurmaca örnekler; iç ID'ler sabit | P1–P2 |
| Belge tam metinleri | K-17 / 10 sensör / sürüm bağlarına uygun hazır içerik | P1–P3 |
| PDF gereksinimi | İlk tercih HTML; ayrıca istenirse paketli PDF | P3 |
| Son animasyon süreleri | timings.ts; prova ile düzenlenir | P7 |
| Hosting/domain | Vercel; root web, base /; özel domain seçilmedi | Yayın URL'si oluşturulup denetlenecek |
| Gerçek sunum cihazı | Bilinmiyor; mevcut cihaz testinin yerine geçtiği iddia edilmez | Prova |
| İnternetsiz yedek | Kapsam kararı henüz verilmedi; PWA kendiliğinden eklenmez | Yayın/prova |

P1–P7 tamamlandı: temel, işlem motoru/kalıcılık, belge/kurum onayı, tedarik/sözleşme, denetim/ağ, olumsuz dallar ve sunum iyileştirmeleri uygulandı. 140 otomatik test, tip/lint ve derleme başarılı. Kalan iş P8: temiz kurulum, Playwright CLI E2E, hedef cihaz/erişim provası, hosting kararı ve yetkilendirilmiş yayının gerçek URL üzerinden doğrulanması. Nicel FPS/performans sonucu ölçülmüş gibi sunulmaz.

## 30. Teknik kaynaklar ve hızlı başvuru

Kaynaklar 28 Eylül 2026 tarihinde incelendi. API/kurulum bilgisi için resmî belgeler, proje akışı için mevcut ürün planı esas alındı. Kurulum daha sonraki tarihte yapılırsa değişmiş paket API'leri yeniden kontrol edilir.

| Konu | Birincil kaynak |
|---|---|
| Vite başlangıç/Node | [Vite Guide](https://vite.dev/guide/) |
| Alias/base/config | [Vite Shared Options](https://vite.dev/config/shared-options) |
| Ortam değişkenleri | [Vite Env and Mode](https://vite.dev/guide/env-and-mode) |
| Statik yayın | [Vite Static Deploy](https://vite.dev/guide/static-deploy) |
| Tailwind 4/Vite | [Tailwind Installation](https://tailwindcss.com/docs/installation/using-vite) |
| shadcn/Vite | [shadcn Installation](https://ui.shadcn.com/docs/installation/vite) |
| Primitive seçimi | [Base UI Default](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) |
| shadcn CLI/yardımcılar | [CLI Reference](https://ui.shadcn.com/docs/cli) |
| Base UI Button | [Button](https://ui.shadcn.com/docs/components/base/button) |
| Router Declarative | [React Router Installation](https://reactrouter.com/start/declarative/installation) |
| Store kalıcılığı | [Zustand persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist) |
| Hydration/merge | [Persisting Store Data](https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data) |
| Seçici kararlılığı | [Zustand v5 Migration](https://github.com/pmndrs/zustand/blob/main/docs/reference/migrations/migrating-to-v5.md) |
| useShallow | [Zustand Hook](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow) |
| React yan etkileri | [StrictMode](https://react.dev/reference/react/StrictMode) |
| Animasyon importları | [Motion Installation](https://motion.dev/docs/react-installation) |
| İkon | [Lucide React](https://lucide.dev/guide/react) |
| Runtime şema | [Zod Basics](https://zod.dev/basics) |
| TS modül çözümü | [TypeScript moduleResolution](https://www.typescriptlang.org/tsconfig/moduleResolution.html) |
| Tekrarlı kurulum | [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) |
| Birim test config | [Vitest Config](https://vitest.dev/config/) |
| Tarayıcı test sunucusu | [Playwright webServer](https://playwright.dev/docs/test-webserver) |
| Test tip denetimi | [Playwright TypeScript](https://playwright.dev/docs/test-typescript) |
| Tek yazıcı sekme | [Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) |
| Tam ekran | [Fullscreen](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API) |

**Kodlamaya devam ederken kısa sıra:** kapsamı oku → sürüm kaydını kontrol et → sıradaki P işini seç → şema/komut sözleşmesini oku → ilgili dosyaları geliştir → hedefli doğrulamayı yap → sonucu kaydet → sonraki işe geç.
