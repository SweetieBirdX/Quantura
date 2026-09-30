# QUANTURA Demo — Kodlama Planı

**Tarih:** 30 Eylül 2026  
**Durum:** P1–P7 tamamlandı; sıradaki paket P8. 140 otomatik test, tip/lint ve üretim derlemesi geçti; P7 sunum kontrolleri tarayıcıda doğrulandı. Ayrıntılar: [Çalışma Kaydı](QUANTURA-Demo-Calisma-Kaydi.md).  
**Ürün kapsamı:** [Güncel Plan ve Senaryo](QUANTURA-Demo-Guncel-Plan-ve-Senaryo.md)

**Ayrıntılı uygulama referansı:** [Teknik Uygulama ve Entegrasyon Rehberi](QUANTURA-Demo-Teknik-Uygulama-Rehberi.md). Kodlama sırasında paket, import, dosya, veri ve test sözleşmeleri bu rehberle birlikte uygulanır.

Bu belge, demo senaryosunu kodlanabilir iş paketlerine dönüştürür. Kullanıcının talimatlarıyla P1–P7 uygulandı ve doğrulandı. P8 tamamlanana kadar yayın maddeleri plan niteliğindedir. 30 Eylül kapsam düzeltmesi: finans onayı bekleme kaldırıldı; sözleşme sonucunda otomatik ödeme tetikleme kaydı gösterilir. Kalıcı şema v4; doğrulanmış eski v1/v2/v3 ilerlemesi korunur.

## 1. Hedef ve kapsam

QUANTURA Demo; başka bir bilgisayarda bağlantıyla açılacak, hazır belgelerle çalışan, beş ekranlı bir web uygulaması olacak. Proje K-17 için 10 sensör modülünün şartname, yetki, imza, onay, üretim, teslim, kabul ve ödeme tetikleme kaydı akışı birbirine bağlanacak.

Üç senaryo görünümü aynı veriyi kullanacak: Belge ve Yetki, Tedarik Zinciri, Sözleşme. Beş ana ekran: Genel Bakış, ID, SIGN, AUDIT, Ağ Görünümü.

Gerçek Hyperledger ağı, blockchain servisi, kriptografik uygulama, ZK prover, IPFS servisi, DB, auth servisi veya ödeme sistemi geliştirilmeyecek. Bunların davranışları uygulamanın senaryo kurallarında temsil edilecek. Hazır rol seçimi kullanılacak; dosya yükleme gerekmeyecek.

Ürünün görünen adı QUANTURA Demo olacak. Açılış doğrudan çalışma ekranı olacak. Kullanıcının belirttiği gibi ayrıca simülasyon tanıtım ekranı veya açıklama bandı eklenmeyecek.

## 2. Planın teknoloji temeli

Son konuşmadaki teknoloji önerisi bu kodlama planının çalışma temeli olarak alınmıştır. Sürüm numaraları geliştirme başlangıcında birlikte uyumlu paketler seçilip lockfile ile sabitlenecektir.

| Sorumluluk | Teknoloji | Kullanım sınırı |
|---|---|---|
| Arayüz ve tipler | React + TypeScript | Bileşenler, ekranlar ve açık veri sözleşmeleri |
| Geliştirme ve paketleme | Vite | İstemcide çalışan uygulama ve statik yayın çıktısı |
| Tasarım | Tailwind CSS + shadcn/ui | Ortak tema, menüler, paneller, tablolar ve geri bildirim |
| Gezinme | React Router | Beş ana ekran ve belge/işlem ayrıntıları |
| Ortak durum | Zustand | Senaryo verisinin tek kaynağı; ekranlara seçici abonelik |
| Yerel kayıt | Zustand persist + localStorage | Aynı tarayıcıda ilerleme; şema sürümü ve kurtarma davranışı |
| Hareket | Motion for React | Durumdan beslenen arayüz ve SVG animasyonları |
| Ağ çizimi | SVG | Sabit kurum yerleşimi, sıralama hizmeti ve işlem yolları |
| İkon | Lucide React | Tutarlı ve ihtiyaca göre alınan ikonlar |
| Çalışma zamanı veri doğrulaması | Zod | Saklanan JSON, komut yükleri ve ortak şemalar; ayrıntılı rehberde tanımlı |
| İş kuralı doğrulaması | Vitest | Yetki, durum geçişleri, tekilleştirme ve sıfırlama gibi kritik kurallar |
| Tarayıcı doğrulaması | Playwright | Tam senaryo, yenileme, gezinme ve sunumda kırılabilecek davranışlar |

Vitest ve Playwright geliştirme/test araçlarıdır. Her görsel bileşen için birim testi üretmek yerine kritik iş kuralları ve tarayıcı akışları sınanacak.

Mock içerikler TypeScript veri dosyalarında tutulacak. Hazır belge ön izlemeleri aynı belge verisinden üretilen HTML düzenleriyle başlayabilir; böylece metin, sürüm ve onay durumu tutarlı kalır. Gerçek PDF dosyası gerekiyorsa ayrıca paketlenen statik varlık olarak eklenir; ilk sürüm için bir PDF işleme kütüphanesi zorunlu değildir.

## 3. Mimari karar: iş kuralı, durum ve görünüm

Veri akışı:

**Kullanıcı işlemi → komut ve bağlam → kural kontrolü → gerekiyorsa ağ işlemi → kesinleşme → ortak durum ve olaylar → ekranlar ve animasyonlar.**

Üç temel sorumluluk ayrı tutulacak:

1. **Senaryo kuralları:** Hangi rol hangi belge sürümünde hangi işlemi yapabilir; sonuç hangi koşulda değişir?
2. **Uygulama durumu:** Belgeler, yetkiler, onaylar, işlemler, parti ve sözleşme şu anda hangi durumdadır?
3. **Görünüm:** Bu durum tabloda, panelde, zaman çizelgesinde veya ağ animasyonunda nasıl gösterilir?

Zustand veriyi saklar; iş kurallarının yerine geçmez. Ekran bileşenleri doğrudan rastgele durum alanlarını değiştirmez. İşlemler ortak komutlar üzerinden uygulanır. Animasyonun tamamlanması, kendi başına iş onayı veya kesinleşme kararı vermez.

İş kuralları React bileşenlerinden bağımsız, küçük TypeScript fonksiyonlarıyla yazılacak. İlk kapsam için ayrıca bir durum makinesi kütüphanesi eklenmeyecek; izin verilen geçişler ve ön koşullar açık tablolar/fonksiyonlarla tanımlanacak.

## 4. Veri modeli

Kayıtlar kalıcı kimliklerle ilişkilendirilecek. Aynı belgenin veya olayın her ekranda ayrı kopyası tutulmayacak. Sayaçlar ve bekleyen işler mevcut kayıtlardan hesaplanacak.

| Veri grubu | Temel bilgiler |
|---|---|
| Proje ve kurum | Kimlik, ad, kurum kademesi ve proje ilişkisi |
| Kullanıcı ve yetki | Profil, kurum, rol, yetkiyi veren kurum, proje, geçerlilik ve iptal durumu |
| Belge ve sürüm | Belge kimliği, sürüm kimliği, tür, içerik referansı, görünürlük ve önceki sürüm |
| Doğrulama ve imza | Belge sürümü, işlem bağlamı, klasik/PQ sonuçları ve imzalayan profil |
| Kurum onayı | Sürüm, kurum, karar, gerekçe ve ilgili işlem |
| İş emri ve parti | Parça, miktar, kullanılan onaylı sürüm ve üretim durumu |
| Kalite ve teslim | Parti, belge referansları, kontrol sonucu, sevkiyat, teslim alma ve kabul |
| Sözleşme ve ödeme tetikleme kaydı | Koşullar, dayanak kayıtları ve varsa tek ödeme tetikleme kaydı |
| Ağ işlemi | İşlem kimliği, başlatan profil, hedef sürüm, aşama ve kayıt referansı |
| Denetim olayı | Olay kimliği, sırası, zamanı, aktör, hedef, sonuç ve varsa ağ/kayıt bağlantısı |
| Demo oturumu | Çalıştırma kimliği, veri şeması sürümü ve senaryo saati |

İmza değerleri ve belge içerik özetleri hazır demo verilerine dayanır. Yeni olay gruplarının Merkle bağlantıları ilgili olay kimliklerinden kararlı bir temsil olarak oluşturulur. Değerler ekran açıldıkça rastgele yeniden üretilmez. Gerçek özel anahtar veya erişim sırrı kullanılmaz.

### 4.1 Ayrı tutulacak durumlar

Belge bütünlüğü, imza sonucu, kurum onayı ve ağ işlemi ayrı alanlar olacak. Örneğin bir belge teknik olarak doğrulanmışken kurum onayı bekleyebilir.

| Süreç | Başlıca durumlar |
|---|---|
| Bütünlük/teknik kontrol | Bekliyor, başarılı, başarısız |
| Klasik ve PQ imza | Eksik, geçerli, geçersiz |
| Belge onayı | Hazır, ana yüklenici bekleniyor, otorite bekleniyor, onaylı, revizyon istendi, reddedildi |
| Ağ işlemi | Kuyrukta, kontrol ediliyor, düğüm onayları alındı, sıralandı, kaydedildi, bağlantı bekliyor, reddedildi |
| Üretim | Teknik onay bekliyor, üretime hazır, üretildi |
| Kalite | Rapor bekliyor, uygun, uygun değil |
| Teslim | Sevkiyat bekliyor, sevkiyatta, teslim alındı, kabul edildi, reddedildi |
| Sözleşme sonucu | Koşullar bekleniyor; koşullar sağlandı ve otomatik tetikleme kaydı oluşturuldu |

Üretim başladığında esas alınan onaylı belge sürümü partiye bağlanır. Sonradan başka sürüm seçilmesi tarihî üretim kaydını yeniden yazmaz.

## 5. İşlemler, zamanlama ve kesinti

### 5.1 Ortak komutlar

Yetki doğrulama, belge kontrolü, imzalama/gönderme, kurum onayı, revizyon talebi, yeni sürüm oluşturma, belge reddi, üretim, kalite raporu ekleme, sevkiyat, teslim alma, kabul/ret, yetki iptali ve demo sıfırlama merkezi işlem fonksiyonlarından yürütülecek.

Ödeme tetikleme kaydı, kabul kesinleştiğinde ve sözleşmenin bütün koşulları sağlandığında oluşturulacak. Aynı sözleşme ve kabul kaydı için ikinci tetikleme kaydı oluşturulmayacak. Finans departmanı veya ek onay adımı bulunmayacak.

### 5.2 Başlatma ve kesinleşme

Ağdan geçmesi gereken komut önce bekleyen bir işlem oluşturur. İş sonucu, gerekli kontroller ve kayıt aşaması tamamlandığında ortak duruma uygulanır. Kullanıcı beklerken onay verilmiş veya teslim kabul edilmiş gibi gösterilmez.

İşlem başlatıldığı anda profil, kurum, belge sürümü ve işlem bağlamı yakalanır. Kullanıcının sonradan başka role geçmesi bekleyen işlemin sahibini değiştirmez.

Yeniden bağlantı veya devam ettirme anında güncel yetki, sürüm ve tekrar işleme koşulları kontrol edilir. İptal edilen yetkiyle başlatılmış ya da eski sürüme ait bir işlem koşulları artık sağlamıyorsa reddedilir.

### 5.3 Tekilleştirme ve olay kaydı

- Devam eden aynı işlemin tekrar tıklanması ikinci iş veya ikinci kayıt oluşturmaz.
- İşlem kimliği ve gerekli hedef/sonuç bağıyla tekrar uygulama engellenir.
- İş durumu değişimi ve buna ait olay, tek tutarlı güncellemede oluşur.
- Başarısız iş işlemi, başarılı ağ kesinleşmesi gibi görünmez.
- Ret olayı denetim geçmişinde bulunabilir; bunun kaydı ile reddedilen işin sonucu ayrı gösterilir.
- Henüz ortak kayda bağlanmamış yerel olayda blok referansı gösterilmez; kayıt bekleme durumu görünür.

### 5.4 Animasyon ve sıfırlama

Tek bir işlem yürütücüsü, ağ aşamalarını ilerletir. Her bileşene dağılmış bağımsız zamanlayıcılar iş durumunu değiştirmez. Motion mevcut aşamayı görselleştirir.

Sıfırlama zamanlayıcıları durdurur, yeni bir çalıştırma kimliği oluşturur ve başlangıç verisinin yeni kopyasını kurar. Eski çalıştırmaya ait gecikmiş callback'ler yeni durumu değiştiremez.

Sayfa değiştirildiğinde işlem durumunun kaybolmaması sağlanır. Sayfa yenilenirse yarım işlem son tamamlanan aşamasıyla yüklenir; gerektiğinde Devam ettir üzerinden, yeniden kontroller yapılarak sürdürülür. Animasyon karesi, DOM bilgisi veya zamanlayıcı nesnesi saklanmaz.

### 5.5 Senaryo zamanı

Örnek yetkiler sabit bir tarihten dolayı sunum günü kendiliğinden geçersizleşmemeli. Yeni demo oturumunda tanımlı bir senaryo saati ve buna bağlı geçerlilik aralıkları kurulacak; zaman bilgisi ilerlemeyle birlikte saklanacak. Olay sırası ayrı artan sıra numarasıyla belirlenir. Gösterilen zaman bilgisi gerçek bir TSA hizmetinin çıktısı olarak uygulanmaz.

## 6. localStorage davranışı

Yalnız senaryo verisi, tamamlanan aşamalar, bekleyen işlemlerin yeniden kurulabilir bilgisi ve gerekli seçimler saklanacak. Büyük belge dosyaları, animasyon ara değerleri ve türetilebilir sayaçlar localStorage'a yazılmayacak.

- İlk açılışta kayıt yoksa başlangıç verisi yüklenir.
- Kayıt varsa şema sürümü ve temel veri yapısı kontrol edilir.
- Desteklenen eski şema için açık bir dönüşüm uygulanabilir.
- Bozuk veya desteklenmeyen kayıt, uygulamayı boş ekranda bırakmaz; kullanıcı başlangıca dönüş seçeneğini görür.
- Tarayıcı saklamayı engellerse demo bellek içinde çalışmaya devam eder; yenilemede ilerlemenin saklanamayacağı belirtilir.
- Sıfırlama yalnız QUANTURA Demo'nun kendi kayıtlarını temizler.
- Farklı bilgisayarlar arasında veri eşzamanlama yapılmaz.

## 7. Önerilen dosya organizasyonu

Bu bölüm klasör oluşturma talimatı değildir; geliştirme başladığında kullanılacak yerleşimdir. İlk kurulumda uygun mevcut proje yapısı varsa korunur.

| Alan | Önerilen konum | İçerik |
|---|---|---|
| Uygulama kabuğu | src/app/ | Router, ana yerleşim ve başlangıç yükleme |
| İş modeli | src/domain/ | Tipler, yetkiler, komutlar, geçiş kuralları ve seçiciler |
| Hazır veriler | src/data/ | Kurumlar, profiller, belge içerikleri ve senaryo başlangıcı |
| Durum ve kayıt | src/state/ | Zustand store, persist ve şema yönetimi |
| İşlem yürütme | src/simulation/ | Ağ aşamaları, kesinti, devam ettirme ve zamanlayıcı yönetimi |
| Genel Bakış | src/features/overview/ | Proje özeti ve bekleyen işler |
| ID | src/features/identity/ | Yetki görünümü, ZK adımları ve iptal |
| SIGN ve iş akışı | src/features/workflow/ | Belge, sürüm, onay, üretim, teslim ve sözleşme görünümleri |
| AUDIT | src/features/audit/ | Zaman çizelgesi, olay ayrıntıları ve kayıt bağlantıları |
| Ağ | src/features/network/ | SVG kurum yerleşimi ve işlem akışı |
| Ortak bileşenler | src/components/ | shadcn/ui bileşenleri ve ürüne özgü ortak parçalar |
| Tema | src/styles/ | Tasarım değişkenleri ve genel stiller |
| Statik varlıklar | public/ | Gereken belge dosyaları, fontlar ve favicon |
| Testler | tests/ | İş kuralı testleri ve tarayıcı senaryoları |

Kod dosyaları ve tanımlayıcılar İngilizce, arayüz ve çalışma belgeleri Türkçe olacak. Dosyalar UTF-8, yeni kod dosyası adları boşluksuz ve Türkçe karakter içermeyen biçimde tutulacak.

## 8. Sıralı geliştirme paketleri

### P1 — Proje temeli ve ilk anlamlı ekran

**28 Eylül 2026 sonucu:** Tamamlandı. Uygulama `web/` içinde; beş ekran, alt rotalar, hazır belge ön izlemesi, profil/senaryo seçicileri ve ilk tema mevcut. Sabit paketler, temiz kurulum, tip denetimi, lint, üç birim testi ve üretim derlemesi doğrulandı. İşlem motoru ve kalıcılık P2'ye bırakıldı.

**Yapılacaklar:** Uyumlu paketler ve paket yöneticisi sabitlenir; React/TypeScript/Vite kurulumu yapılır. Beş ekranın gezinme yapısı, QUANTURA teması, kurum/senaryo seçicileri ve hazır şartnameyi gösteren ilk çalışma yüzeyi hazırlanır. Görsel yön, okunabilirlik ve temel yerleşim ilk ürün kodundan önce belirlenir. Yeni site için uygun favicon eklenir.

**İlk gösterim:** Proje K-17 ve gerçek örnek içeriği görünür; kullanıcı belge ayrıntısını açabilir ve ekranlar arasında dolaşabilir. İşlemler henüz bağlanmadıysa tamamlanmış sonuç gösterilmez. Bu ilk anlamlı yüzey hazır olunca yerel ön izleme gösterilir; bütün modüllerin bitmesi beklenmez.

**Tamamlanma ölçütü:** Uygulama çalışır, ana içerik ilk ekranda görünür, gezinme çalışır, derleme ve tip denetimi başarılıdır.

### P2 — Veri modeli, senaryo motoru ve yerel kayıt

**29 Eylül 2026 sonucu:** Tamamlandı. Domain şeması, bağımsız seed, sekiz belge/yetki komutu, tekilleştirme ve kaynak rezervasyonu, işlem yürütücüsü, atomik kesinleşme, temel denetim, sürümlü kayıt, kurtarma, sıfırlama ve tek yazıcı sekme eklendi. Tip/lint, 54 otomatik test ve build geçti. Belge gönderimi arayüzden denenebilir. Üretim/teslim/ödeme komutları P4, kanıt grupları P5, tam olumsuz senaryo kontrolleri P6 kapsamında genişletilecek.

**Bağımlılık:** P1.

**Yapılacaklar:** Tipler, başlangıç verileri, komutlar, rol/yetki kontrolleri, durum geçişleri, tekilleştirme, minimal ağ yürütücüsü ve temel denetim olayları oluşturulur. Zustand store, localStorage, oturum kimliği, senaryo saati, yenileme ve sıfırlama davranışları bağlanır.

**Tamamlanma ölçütü:** Aynı işlem tek sonuç üretir; geçersiz geçişler engellenir; rol değişimi bekleyen işlemin sahibini değiştirmez; yenileme ve sıfırlama tutarlıdır. Kritik kurallar Vitest ile doğrulanır.

### P3 — ID ve SIGN ile ilk tam belge akışı

**29 Eylül 2026 sonucu:** Tamamlandı. Yetki belgesi ve sınırlı kanıt görünümü, sürüme bağlı hazır içerik, depolama ayrımı, bütünlük kontrolü, ayrı ECDSA/ML-DSA sonuçları, iki kurum onayı, bekleyen işler ve onay/imza geçmişi bağlandı. Şartname yalnız son onay kesinleşince yürürlüğe girer; iş emri aynı sürüme bağlanarak üretime hazır olur. Tip/lint, 63 otomatik test, üretim derlemesi ve tarayıcı belge akışı doğrulandı. Üretim/teslim/ödeme henüz başlamaz; P4 kapsamındadır.

**Bağımlılık:** P2.

**Yapılacaklar:** Yetki belgesi, ZK görünümü, belge ön izleme, şifreli depolama/ortak kayıt ayrımı, bütünlük kontrolü, iki imza adımı, ana yüklenici ve otorite onayları birleştirilir. İlk denetim olayları ve ağ işlem durumu arayüzde görünür.

**Tamamlanma ölçütü:** Hazır şartname yetkili erişimden iki kurum onayına kadar ilerler; yalnız kayıt kesinleşince onaylı olur ve üretim iş emri açılır. Diğer role geçildiğinde aynı belge bekleyen işlerde görünür.

### P4 — Tedarik zinciri ve sözleşme

**29 Eylül 2026 sonucu:** Tamamlandı. Üretim, kalite raporu, sevkiyat, ayrı teslim alma ve imzalı kabul/ret kayıtları bağlandı. Reddedilen teslim için geçmişi koruyan düzeltme yolu var. Üç sözleşme koşulu sağlandığında kabul ile aynı commit'te tek ödeme kaydı oluşur. 30 Eylül kararıyla bu sonuç finans onayı yerine otomatik tetikleme kaydı olarak güncellendi. Kalite/teslim belgeleri ve dayanak bağlantıları hazır; v1 → v2 dönüşümü P3 ilerlemesini korur. Tip/lint, 89 otomatik test, üretim derlemesi ve tarayıcı akışları doğrulandı.

**Bağımlılık:** P3.

**Yapılacaklar:** PARTİ-017, üretim, kalite raporu, sevkiyat, teslim alma, teslim kabulü, sözleşme koşulları ve ödeme tetikleme kaydı bağlanır. Hazır kalite/teslim belgeleri ilgili aşamada seçilir.

**Tamamlanma ölçütü:** Üç senaryo arasında veri kaybetmeden gezilir. Onaysız belgeyle üretim ilerlemez; kabul edilmemiş teslim ödeme tetikleme kaydı oluşturmaz; bütün koşullar sağlandığında tek tetikleme kaydı oluşur. İlk açılıştan “Sözleşme koşulları sağlandı” ve “Ödeme tetikleme kaydı otomatik oluşturuldu” sonucuna kadar başarılı hikâye çalışır.

### P5 — AUDIT ve ağ anlatımının tamamlanması

**29 Eylül 2026 sonucu:** Tamamlandı. Kapsam filtreleri, olay/karar ayrıntıları, sürüm/parti/sözleşme bağlantıları ve kesinleşmiş bloklara bağlı Merkle grupları eklendi. Seçilen ağ işleminin fazı, gerekli düğümleri, kesinti ve açık devam davranışı aynı domain durumuna bağlıdır. v1/v2 kayıtları v3 olarak korunur. Tip/lint, 113 test, derleme ve tarayıcı denetim/ağ akışları doğrulandı.

**Bağımlılık:** P4; P2'deki olay ve işlem modeli kullanılır.

**Yapılacaklar:** Bütün iş olayları tek zaman çizelgesinde bağlanır. Olay ayrıntıları, sürüm/parti/sözleşme bağlantıları ve Merkle kayıt grubu görünümü tamamlanır. SVG ağında kurumlar, düğüm kontrolleri, sıralama hizmeti ve kayıt adımları işlenir.

**Tamamlanma ölçütü:** Ekran, animasyon ve denetim aynı işlem kimliklerini kullanır. Denetçi şartnameden ödeme tetikleme kaydına kadar dayanak zincirini açabilir. Ağ göstergeleri gerçek ortak demo durumundan beslenir.

### P6 — Olumsuz durumlar ve dönüş yolları

**30 Eylül 2026 sonucu:** Tamamlandı. Gerekçeli revizyon/ret, yeni sürüm ve sürüm geçmişi, otoritenin yetki yönetimi, erişim engelinden geçerli profile dönüş bağlandı. Tip/lint, 135 test ve üretim derlemesi geçti. Tarayıcıda v1.0 revizyon → v1.1 otorite reddi → v1.2 yeniden onay zinciri doğrulandı. Kullanıcının son onayıyla T17 tamamlandı: Selin'in iptal kararı kesinleşti, Ece'nin eski gönderimi reddedildi ve Can kendi erişim/bütünlük/imzasıyla yeni gönderim yaptı. Ana 5173 kaydı korunarak ayrı 4175 oturumunda sınandı. Sonraki iş P7.

**Bağımlılık:** P5. Temel ret kuralları P2/P3 sırasında da uygulanır; bu pakette bütün gösterimler tamamlanır.

**Yapılacaklar:** Yetkisiz erişim, değiştirilmiş belge, bozuk/eksik imza, revizyon, belge reddi, yetki iptali, ağ kesintisi ve teslim reddi arayüzden çalıştırılabilir hâle getirilir. Her dalın sonucu ve devam yolu bağlanır.

**Tamamlanma ölçütü:** Hata yalnız bildirim olarak kalmaz; akışı gerektiği yerde durdurur ve denetim geçmişine doğru sonuç kaydedilir. Yeni sürüm eski onayları devralmaz. Kesinti sonrası iptal edilmiş yetkiyle işlem tamamlanmaz. Kullanıcı geçerli örnek veya yeni sürümle devam edebilir.

### P7 — Akıcılık, okunabilirlik ve sunum kullanımı

**30 Eylül 2026 sonucu:** Tamamlandı. %100/%125/%150/%200 metin ayarı, hareket azaltma ve tam ekran kontrolleri eklendi. Tema/typography, dar ekran düzeni, klavye ve pencere odağı iyileştirildi. 1366×768, 1920×1080 ve 320/375 piksel görünümleri; %200 metin; tam ekran/Escape; pending rol/gezinme; bitiş ve reset kontrol edildi. 140 otomatik test, tip/lint ve build geçti. Gerçek cihaz/hosting provası P8'de; ayrıntı ve sınırlar çalışma kaydında.

**Bağımlılık:** P6. Temel tasarım P1'den itibaren korunur; görsel çalışma tamamen sona bırakılmaz.

**Yapılacaklar:** Motion geçişleri, ağ hareketleri, durum geri bildirimleri ve panel davranışları düzenlenir. Animasyonlar kısa ve amaca bağlı tutulur. Hareket azaltma tercihinde işlev korunur. Tam ekran, klavye ile kullanım, görünür odak ve farklı ekran boyutları kontrol edilir.

**Tamamlanma ölçütü:** 1366×768 ve 1920×1080 masaüstü boyutlarında temel işlemler rahat kullanılır; daha dar ekranlarda içerik taşmaz. 200% metin büyütmede temel kontroller erişilebilir kalır. Ana metinler okunur, gerekli durum bilgileri yalnız renkle anlatılmaz. Hareket sırasında rol/ekran değişimi süreci bozmaz.

**Performans yaklaşımı:** Ağ hareketi her karede bütün uygulama durumunu güncellemez. Kalıcı kayıt yalnız anlamlı değişikliklerde yapılır. Gerekli varlıklar optimize edilir; başka bilgisayarda ilk açılış ve işlem tepkisi ölçülerek değerlendirilir. Ölçülmeden FPS veya yüklenme süresi garantisi verilmez.

### P8 — Son doğrulama ve bağlantıyla teslim

**30 Eylül hazırlık sonucu:** Vercel seçildi; root `web`, yapılandırma `web/vercel.json`. Ayrı temiz kopyada `npm ci`, 140 test, tip/lint ve build geçti. GitHub hedefi `SweetieBirdX/Quantura`. Yayın hazırlığı hazır; canlı URL ve hedef cihaz kontrolü sonrasında P8 kabul kutusu kapatılacak. [Yayın adımları](../web/DEPLOY.md).

**Bağımlılık:** P7.

**Yapılacaklar:** Tip denetimi, üretim derlemesi ve kritik testler tamamlanır. Hosting ve adres seçimi, kullanıcıların bağlantıyı açabileceği erişim biçimiyle netleştirilir. Statik yayın yapılandırması ve alt sayfadan yenileme davranışı kontrol edilir. Tam uygulama yayımlandıktan sonra temiz tarayıcı oturumunda aynı senaryo denenir.

**Tamamlanma ölçütü:** Bağlantı beklenmedik giriş zorunluluğu olmadan hedef sunum bilgisayarında veya eşdeğer temiz oturumda açılır. Bütün belgeler yüklenir; alt sayfa yenilemesi hata vermez; ana akış, olumsuz örnekler ve sıfırlama çalışır. Yerel çalışan sürümün yanında yayın bağlantısındaki sonuç da doğrulanır.

Bu paket gelecekteki uygulama tesliminin parçasıdır. Bugünkü plan hazırlama isteği kapsamında yayın yapılmaz. Sites kullanılırsa o tarihteki Sites hosting akışı uygulanır; kullanıcı başka sağlayıcı seçerse o seçim esas alınır.

## 9. Kritik doğrulama matrisi

Testler ilgili özellik geliştirildiğinde eklenir. Son aşamada bütün önemli akışlar birlikte çalıştırılır. Görsel ayrıntıları taklit eden çok sayıda test yerine beklenen iş sonuçları sınanır.

| Kontrol | Beklenen sonuç | Düzey |
|---|---|---|
| İlk açılış | Hazır belgeler ve doğru başlangıç durumları | Tarayıcı |
| Tam başarılı akış | Onaylı belge, tamamlanan iş emri, kabul edilen parti, tek ödeme tetikleme kaydı | İş kuralı + tarayıcı |
| Yanlış rol/iptal edilmiş yetki | İlgili işlem reddedilir; sonraki durum oluşmaz | İş kuralı + tarayıcı |
| Değiştirilmiş belge/bozuk imza | Doğrulama başarısız; onaya gönderme tamamlanmaz | İş kuralı + tarayıcı |
| Yeni belge sürümü | Önceki onaylar görünür geçmişte kalır; yeni sürüm için yeniden onay gerekir | İş kuralı + tarayıcı |
| Kesinti | Geçerli kayıt oluşmaz; bekleyen durum görünür | İş kuralı + tarayıcı |
| Kesintide yetki iptali | Bağlantı gelince eski işlem reddedilir | İş kuralı |
| Beklerken rol değiştirme | İşlemin ilk aktörü değişmez | İş kuralı + tarayıcı |
| Çift tıklama/yeniden deneme | Tek onay ve tek ödeme tetikleme kaydı | İş kuralı + tarayıcı |
| İşlem sürerken sıfırlama | Eski zamanlayıcı yeni başlangıç verisini değiştiremez | İş kuralı + tarayıcı |
| Sayfa yenileme | İlerleme korunur; yarım işlem yanlışlıkla tamamlanmış olmaz | Tarayıcı |
| Bozuk/saklanamayan kayıt | Uygulama kullanılabilir kalır; tanımlı kurtarma davranışı vardır | İş kuralı + tarayıcı |
| Teslim reddi | Kabul koşulu açık kalır; ödeme tetikleme kaydı oluşmaz | İş kuralı + tarayıcı |
| İz tutarlılığı | Ağ, belge, parti ve AUDIT aynı işlem/sürüm bağlantılarını gösterir | İş kuralı + tarayıcı |
| Doğrudan alt sayfa açılışı | Yayında belge/ekran rotası çalışır | Yayın sonrası tarayıcı |

Chrome/Edge sunum kullanımına öncelik verilir. Chromium dışındaki bir tarayıcıda da temel açılış, belge görünümü ve gezinme kontrol edilir. Elde olmayan gerçek sunum donanımı denenmiş gibi raporlanmaz.

## 10. Geliştirme takibi ve kapsam sınırı

30 Eylül 2026 çalışma durumu:

- [x] P1 — Temel ve ilk anlamlı ekran
- [x] P2 — Veri, kurallar, yürütücü ve kalıcılık
- [x] P3 — Kimlik, belge ve kurum onayları
- [x] P4 — Üretim, teslim ve sözleşme
- [x] P5 — Denetim ve ağ görünümü
- [x] P6 — Olumsuz durumlar ve devam yolları
- [x] P7 — Akıcılık ve sunum kullanımı
- [ ] P8 — Son doğrulama ve yayın bağlantısı

Her paketin sonunda çalışan çıktı, tamamlanan kabul ölçütleri ve kalan eksikler kısa olarak kaydedilecek. Yalnız ekranın görünmesi, ilgili iş akışının tamamlandığı anlamına gelmez.

Bu planda zaman tahmini verilmedi; geliştirme başlangıcında mevcut ortam, görsel yön ve kullanılacak varlıklar görüldükten sonra süre tahmin edilebilir. Tamamlanma paketlerin kabul ölçütleriyle takip edilir.

Ek DB, auth, gerçek kriptografi, üç boyutlu ağ, ağ düzenleme editörü, farklı cihazlarda ortak oturum, ERP entegrasyonu veya canlı ödeme bağlantısı mevcut kapsamda yoktur. Bunlar için kendiliğinden paket/servis eklenmeyecek.

## 11. Açık uygulama kararları

| Konu | Ne zaman netleşecek? |
|---|---|
| Renk, tipografi ve kesin yerleşim | P1'in ilk ürün kodundan önce |
| Uyumlu paket sürümleri ve paket yöneticisi | P1 kurulumunda |
| Son örnek kurum/profil adları ve belge metinleri | P1–P2 |
| Ağ hareketinin ve işlem adımlarının sunum süresi | P5–P7 |
| Hosting, domain ve erişim biçimi | Yayın hazırlığında; P8'den önce |
| Gerçek sunum bilgisayarı ve tarayıcısı | Bilindiğinde son doğrulamada |
| Sunumda gösterilecek olumsuz dalların seçimi | Prova sırasında; bütün dallar uygulamada bulunacak |

## 12. Teknik dayanaklar

Teknoloji özellikleri için resmî kaynaklar; mimari, paket sırası ve kabul ölçütleri bu projeye özel plan kararlarıdır. Kaynaklar 28 Eylül 2026 tarihinde incelendi.

- [React ve Vite ile uygulama temeli](https://react.dev/learn/build-a-react-app-from-scratch)
- [Tailwind CSS ve Vite](https://tailwindcss.com/docs/installation/using-vite)
- [shadcn/ui](https://ui.shadcn.com/docs)
- [React Router](https://reactrouter.com/start/declarative/installation)
- [Zustand ve persist](https://github.com/pmndrs/zustand)
- [Motion for React](https://motion.dev/docs/react)
- [Animasyon performansı](https://motion.dev/docs/performance)
- [Lucide React](https://lucide.dev/guide/react)
- [Vitest](https://vitest.dev/guide/)
- [Playwright](https://playwright.dev/docs/intro)

Ürün kapsamı değişirse önce Güncel Plan ve Senaryo ile bu kodlama planının birbiriyle tutarlı olması sağlanmalıdır. Eski araştırma raporları, uygulama kapsamını bu belgelere haber verilmeden genişletmek için kullanılmamalıdır.
