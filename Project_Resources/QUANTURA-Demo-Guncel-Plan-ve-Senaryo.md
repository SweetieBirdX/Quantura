# QUANTURA Demo — Güncel Plan ve Senaryo

**Kayıt tarihi:** 30 Eylül 2026  
**Proje:** QUANTURA / METUChain Qore  
**Durum:** P1–P7 tamamlandı. 140 otomatik test, tip/lint, üretim derlemesi ve P7 sunum kontrolleri geçti. Sonraki paket P8: temiz kurulum, son doğrulama ve yayın. [Çalışma Kaydı](QUANTURA-Demo-Calisma-Kaydi.md).  
**Kayıt amacı:** Konuşmada netleştirilen demo kapsamını ve son senaryo taslağını kalıcılaştırmak; sonraki çalışmalarda buradan devam etmek.

**Kodlama referansı:** [Kodlama Planı](QUANTURA-Demo-Kodlama-Plani.md). Uygulama sırası P1–P8 olarak korunur; ilk yedi paket tamamlandı. Şartnameden otomatik ödeme tetikleme kaydına kadar ana hikâye, olumsuz dallar ve devam yolları, denetim/kanıt bağlantıları ve ağ işlem anlatımı çalışır. Sunum ayarları, metin büyütme, hareket azaltma, tam ekran ve klavye/dar ekran iyileştirmeleri eklendi. P8 son kontrol/yayın bekler.

**Teknik referans:** [Teknik Uygulama ve Entegrasyon Rehberi](QUANTURA-Demo-Teknik-Uygulama-Rehberi.md). Kullanıcının istediği ayrıntılı paket, import, entegrasyon, veri ve test planıdır; ürün kapsamını bu belgeyle birlikte korur.

## 1. Bu belgenin kullanımı

Bu belge, QUANTURA Demo için güncel çalışma referansıdır. Önceki araştırma ve yarışma raporları projenin genel vizyonunu açıklamaya devam eder; bu raporlardaki gerçek ağ, gerçek kriptografi, ölçek ve üretim altyapısı hedefleri demo için yapılacak işlere otomatik olarak eklenmez.

Kullanıcının 28 Eylül 2026 tarihli “ilk aşamadan kodlamaya başla” talimatıyla P1 geliştirildi; ardından P2 talimatıyla ortak veri modeli ve işlem/kayıt altyapısı, P3 talimatıyla yetkili erişimden iki kurum onayı ve üretime hazır iş emrine kadar belge akışı eklendi. Bu belge bütün ürün hedefini korur; uygulanan ve bekleyen işler çalışma kaydında ayrılır. Yayın henüz yapılmadı.

Buradaki işleyişler tasarlanan demo davranışlarıdır; geliştirilmiş veya test edilmiş özelliklerin beyanı değildir. Örnek proje, kurum rolleri, belge kimlikleri ve parça bilgileri senaryo içeriğidir.

## 2. Netleşmiş kapsam ve kullanıcı tercihleri

1. Görünen ürün adı **QUANTURA Demo** olacak.
2. Amaç, izleyicinin QUANTURA'nın kurumlar arasında nasıl çalışacağını görerek anlamasıdır.
3. Demo bir web sitesi/web uygulaması üzerinden sunulacak. Kullanıcı, bağlantıyı sunum yapılan yerdeki başka bir bilgisayarda açabilecek.
4. Gerçek private blockchain veya Hyperledger Fabric ağı kurulmayacak.
5. İmza, post-kuantum kriptografi, ZK, şifreleme, düğüm iletişimi, konsensüs, blok üretimi ve ödeme tetikleme sonucu tamamen temsili olacak.
6. Arayüzdeki düğmeler, belge durumları, rol geçişleri ve işlem geçmişi birbirine bağlı çalışacak. Ekranlar ortak senaryo durumunu kullanacak.
7. Belge yükleme zorunluluğu olmayacak. Belgeler ve başlangıç verileri siteyle birlikte hazır gelecek.
8. Kullanıcı ana arayüzün doğrudan QUANTURA Demo olarak sunulmasını istiyor. Açılışta ayrıca simülasyon açıklaması veya temsili/mock ibareleriyle bir tanıtım katmanı istenmiyor. Uygulama kapsamı bu iç plan belgesinde açıkça tutuluyor.
9. İlk kapsam için harici DB ve gerçek kullanıcı doğrulama altyapısı gerekmiyor. Hazır profiller üzerinden kurum/rol seçimi yapılacak.
10. Bütün akışı başlangıca döndüren bir demo sıfırlama işlemi bulunacak.
11. 30 Eylül kararı: ödeme, sözleşme koşullarının otomatik tetikleme kaydı olarak gösterilecek; finans departmanı/onay akışı eklenmeyecek. “Ödeme yapıldı” veya dış finans sisteminde süreç başlatıldığı iddia edilmeyecek.

## 3. Demo kapsamını oluşturan üç senaryo

Üç senaryo aynı proje, belge, parça ve sözleşme kayıtları üzerinden birbirine bağlanır:

| Senaryo | Kullanıcıya gösterilen değer |
|---|---|
| Belge ve Yetki | Yetkili erişim, seçici bilgi paylaşımı, belge bütünlüğü, hibrit imza ve kurum onayları |
| Tedarik Zinciri | Onaylı belgeye bağlı üretim, kalite kontrolü, sevkiyat, teslim ve kabul geçmişi |
| Sözleşme | Belgelenmiş teslim/kabul sonuçlarına bağlı koşullar ve ödeme tetikleme kaydı |

Senaryo seçimi ilgili görünümü açar. Seçim yapmak işlemleri kendiliğinden tamamlamaz, rol değiştirmez veya ilerlemeyi sıfırlamaz. Henüz ön koşulları tamamlanmayan aşamalar bekleyen durumlarıyla görünür.

## 4. Ana ekranlar ve gezinme

Beş ana ekran korunacak. Üretim, teslim ve sözleşme işleri seçilen senaryoya göre bu ekranların içeriğinde gösterilecek; ayrı büyük uygulama modüllerine dönüştürülmeyecek.

| Ekran | Gösterilecek içerik |
|---|---|
| Genel Bakış | Proje, üç kademeli kurum yapısı, senaryo ilerlemesi, bekleyen işler, aktif belgeler ve son olaylar |
| ID — Kimlik ve Yetkiler | Kullanıcı profilleri, kurum ve proje yetkileri, yetki belgesi, geçerlilik/iptal durumu ve ZK görünümü |
| SIGN — Belgeler ve İş Akışı | Hazır belgeler, sürümler, ön izleme, imza ve doğrulama sonuçları, kurum onayları; ilgili senaryoda iş emri, teslim ve sözleşme ayrıntıları |
| AUDIT — Denetim | İlişkili kayıtların zaman çizelgesi, olay ayrıntıları, ret gerekçeleri, sürüm geçmişi ve kayıt bütünlüğü görünümü |
| Ağ Görünümü | Kurum düğümleri, işlem kontrolleri, düğüm onayları, sıralama hizmeti, blok ve kayıt akışı; bekleyen işlemler |

Üst bölümde senaryo seçimi, kurum/rol seçimi ve aktif proje bağlamı bulunacak. Sıfırlama ve tam ekran kullanım seçenekleri sunumu kolaylaştıracak.

Kurum hiyerarşisi: **Tier-1 proje otoritesi → Tier-2 ana yüklenici → Tier-3 alt yüklenici.** Bu sınıflar kurumsal rollerdir. Üç kurum kartı, tam olarak üç konsensüs düğümü veya üç sunucu bulunduğu anlamına gelmez. Sıralama hizmeti ağ görünümünde ayrıca gösterilir.

## 5. Veri, auth ve kalıcılık yaklaşımı

| İhtiyaç | Planlanan çözüm |
|---|---|
| İlk açılış verileri | Siteyle birlikte gelen hazır kurum, profil, belge ve senaryo kayıtları |
| Kullanıcı işlemleri | Uygulama içinde tanımlanmış kurallar ve durum geçişleri |
| Ekranlar arası tutarlılık | Tek ortak uygulama durumu |
| Sayfa yenilenince devam | Aynı tarayıcıda localStorage ile ilerlemeyi saklama |
| Başlangıca dönüş | Demo verisini ve bekleyen adımları başlangıç durumuna döndüren sıfırlama |
| Rol değişimi | Hazır kullanıcı profilleri ve bu profillere bağlı arayüz yetkileri |
| Belge ön izlemesi | Siteyle birlikte gelen örnek belgeler veya hazırlanmış belge içerikleri |

Başka bilgisayarda ilk kez açılan bağlantı hazır başlangıç verilerini gösterir. Bir bilgisayarın localStorage verisi diğer bilgisayara kendiliğinden taşınmaz. Mevcut kapsam, sunucunun tek tarayıcı üzerinden roller arasında geçiş yapmasıdır.

Birden fazla bilgisayardan ortak senaryoyu eşzamanlı yürütme daha sonra istenirse ortak backend/veri katmanı ayrıca değerlendirilir; şu anki kapsamın parçası değildir.

Gerçek auth planlanmıyor. Giriş ekranı eklenmesi kesinleşmedi; hazır rol seçimi yeterli başlangıç yaklaşımıdır. Örnek kullanıcılar mock veri içinde tutulabilir. Frontend'e gönderilen ortam değişkenleri gizli bilgi saklama yöntemi değildir. Gerçek şifre veya özel anahtar istemciye açık .env değişkenlerinde tutulmaz. .env gerekirse gizli olmayan uygulama ayarları için kullanılır.

Sonraki teknoloji görüşmesine dayanarak kodlama planının çalışma temeli React + TypeScript + Vite, Tailwind CSS + shadcn/ui, Motion for React, Zustand, React Router ve SVG olarak alındı. Sürümler package-lock.json içinde sabittir. 30 Eylül yayın hazırlığında Vercel ve GitHub SweetieBirdX/Quantura seçildi; root web, base / ve env gerektirmeyen statik yayın ayarları hazırlandı. Özel domain seçilmedi; gerçek yayın URL'si kontrolü bekler. Ayrıntılar Kodlama Planı ve web/DEPLOY.md belgelerindedir.

## 6. Ortak hikâye ve başlangıç kayıtları

**Proje K-17 kapsamında bir alt yüklenici 10 adet sensör modülü üretecek.** Üretimden önce teknik şartname doğrulanacak ve ilgili kurumlarca onaylanacak. Üretim, kalite ve teslim kayıtları bu onaylı sürüme bağlanacak. Teslim kabul edilince sözleşme koşulları tamamlanacak ve ödeme tetikleme kaydı oluşacak.

| Rol | Senaryodaki yetkisi |
|---|---|
| Alt yüklenici — Üretim mühendisi | Belgeyi doğrulatma, imzalama, onaya gönderme, üretim ve sevkiyat kaydı oluşturma |
| Ana yüklenici — Teknik ve kalite sorumlusu | Şartname inceleme, onay, revizyon/ret ve teslim kabulü |
| Proje otoritesi — Proje yetkilisi | Son teknik onay, yetki yönetimi ve proje takibi |
| Denetçi | Yetkisi kapsamında işlem geçmişi ve kayıt ilişkilerini inceleme |
| Yetkisiz personel | Olumsuz erişim örneği |

Hazır başlangıç içeriği:

| Kayıt | Başlangıç durumu |
|---|---|
| Teknik Şartname v1.0 | Sistemde kayıtlı, doğrulama bekliyor |
| Değiştirilmiş şartname örneği | Bütünlük hatası gösteriminde kullanılabilir |
| Teknik Şartname v1.1 | Revizyon istendiğinde devreye alınacak hazır içerik; henüz aktif sürüm değil |
| Tedarik sözleşmesi | Senaryo başlangıcında yürürlükte |
| Kalite raporu | Üretim tamamlandığında partiye bağlanacak hazır belge |
| Teslim belgesi | Sevkiyat aşamasında kayda eklenecek hazır belge |
| Üretim iş emri | Teknik onayları bekliyor |

Örnek üretim partisi **PARTİ-017** olarak gösterilecek. Tamamlanmamış üretim, teslim veya onay kayıtları ilk açılışta tamamlanmış gibi gösterilmez.

Sözleşmenin üç koşulu: **10 adet teslim + başarılı kalite kontrolü + ana yüklenicinin teslim kabulü.**

## 7. Uçtan uca ana akış

### Adım 1 — Genel Bakış ve rol seçimi

Bağlantı açılır. Genel Bakış'ta Proje K-17, kurumlar, hazır belgeler, bekleyen onaylar ve aşamalar görünür. Belge ve Yetki senaryosu ile alt yüklenici profili seçilir.

Kullanıcı başka bilgisayardan dosya getirmek zorunda değildir. Başlangıç ekranındaki sayılar ve listeler aynı hazır kayıtlardan türetilir.

### Adım 2 — Kimlik ve yetki doğrulama

Alt yüklenici teknik şartnameyi açmak ister ve **Yetkimi doğrula** işlemini başlatır.

Sırayla yetkiyi veren kurumun tanınması, proje eşleşmesi, rolün işlem yetkisi, geçerlilik süresi ve iptal durumu gösterilir.

ZK görünümünde doğrulayıcıya açıklanan sonuçlar ile paylaşılmayan bilgiler ayrılır:

| Açıklanan sonuç | Paylaşılmayan bilgi |
|---|---|
| Proje K-17 için gerekli yetki sağlanıyor | Diğer projelere ait yetkiler |
| Yetki güncel ve geçerli | İşlem için gerekmeyen kişisel bilgiler |
| Kanıt bu belge ve erişim isteğiyle ilişkili | Yetki belgesinin bütün içeriği |

Başarılı sonuç **Erişim yetkisi doğrulandı** olur. Belge açılır ve erişim kararı AUDIT geçmişine eklenir. Denetçinin görebileceği kimlik ayrıntıları kendi yetkisiyle sınırlıdır; ZK görünümü sistemin hiçbir yerinde kimlik bilinmediği iddiasına dönüştürülmez.

### Adım 3 — Belge ve şifreli depolama

SIGN ekranında Teknik Şartname v1.0 ön izlemesi, sahibi, proje ilişkisi, sürümü, içerik özeti ve erişim politikası görünür.

**Depolama ayrıntıları** iki alanı gösterir:

- Şifreli belge deposu: dosya içeriği, depolama referansı ve anahtar erişimi.
- Ortak kayıt: belge kimliği, sürüm, içerik özeti, onay durumu ve işlem referansları.

Dosyanın şifreli saklanması ve içerik anahtarının korunması görselleştirilir. Teknoloji ayrıntısı açılırsa içerik şifrelemesi ile ML-KEM'in anahtar kurma/koruma rolü ayrı anlatılır. Özel anahtarlar veya gerçek erişim sırları demo verisi olarak kullanılmaz.

### Adım 4 — Belge bütünlüğünü doğrulama

**Doğrulamayı başlat** seçilir. Belgenin içerik özeti kayıtlı sürümle karşılaştırılır. Başarılı sonuç **Bütünlük kontrolü başarılı** olur.

Bu adım belgenin iş açısından kabul edildiği anlamına gelmez. Kurumların içerik onayı sonraki adımlardadır.

### Adım 5 — Hibrit imza ve onaya gönderme

**İmzala ve onaya gönder** seçilir. Aynı belge sürümüne bağlı klasik ECDSA ve post-kuantum ML-DSA imza adımları ayrı ayrı gösterilir. İki bileşenin sonucu, imzalayan kurum ve belge sürümü birlikte görünür.

Her iki bileşen başarılıysa işlem ilerler. İmzalardan biri eksik veya başarısızsa onaya gönderme tamamlanmaz.

### Adım 6 — Ağda kayda alınma

Ağ Görünümü'nde işlem şu sırayla ilerler:

**Gönderildi → ilgili kurum düğümleri kontrol etti → gerekli düğüm onayları toplandı → sıralama hizmetine iletildi → blok oluşturuldu → işlem geçerli olarak kaydedildi.**

Kesinleşen işlem sonrasında belge **Ana yüklenici onayı bekleniyor** olur. İşlem kimliği ve blok referansı görünür; ana yüklenicinin bekleyen işler listesi ve AUDIT ekranı aynı olay üzerinden güncellenir.

Sonraki durum değiştiren kurum işlemleri de aynı ağ/kayıt gösterimini kullanır. İşlemin alınması ve geçerli olarak kesinleşmesi ayrı durumlardır. Kurum çalışanının belgeye verdiği iş onayı ile ağ düğümlerinin işlem onayları da ayrı gösterilir.

### Adım 7 — Ana yüklenici incelemesi

Ana yüklenici rolüne geçilir. Aynı belge Bekleyen onaylar listesinde görünür. Belge sürümü, doğrulama sonuçları ve alt yüklenicinin imzası açılabilir.

Üç seçenek vardır: **Onayla**, **Revizyon iste**, **Reddet**.

Ana akışta Onayla seçilir. Ana yüklenicinin imzalama ve ağ kaydı adımları tamamlanır. Belge **Proje otoritesi onayı bekleniyor** durumuna geçer.

### Adım 8 — Proje otoritesinin son onayı

Proje otoritesi rolüne geçilir. Belge ve önceki onay incelenir, **Son onayı ver** seçilir.

İmza ve kayıt adımları tamamlanınca belge **Onaylandı — yürürlükte** olur. İlgili kurumlar onaylı sürümü görür. Bağlı iş emri **Üretime hazır** durumuna geçer.

Hangi kurumun hangi sürümü hangi sırayla onayladığı belge ayrıntısında korunur.

### Adım 9 — Üretim

Tedarik Zinciri senaryosu ve alt yüklenici rolü seçilir. İş emri 10 adet sensör modülünü, Proje K-17'yi ve onaylı şartname sürümünü gösterir.

**Üretimi tamamla** seçilince PARTİ-017 üretim kaydı oluşur. Kayıt, üretimde esas alınan belge sürümüne bağlıdır.

Revizyon dalı kullanıldıysa iş emri ve üretim kaydı gerçekten onaylanmış güncel sürümü kullanır; sabit olarak v1.0 göstermez.

### Adım 10 — Kalite kontrolü

**Kalite raporunu ekle** seçilir. Hazır kalite raporu partiyle ilişkilendirilir. Belgenin doğrulama ve imzalama adımları gösterilir.

Başarılı kalite sonucu sonrasında parti **Sevkiyata hazır** olur. İlgili olaylar üretim kaydıyla aynı geçmişe bağlanır.

### Adım 11 — Sevkiyat ve teslim alma

**Sevkiyatı başlat** seçilir. Hazır teslim belgesi; parti, miktar, alıcı ve onaylı şartname sürümüyle ilişkilendirilir.

Partinin çizelgesi **Üretildi → kalite kontrolü tamamlandı → sevkiyata çıktı** şeklinde ilerler.

Ana yüklenici rolünde **Teslim alındı** seçilir. Parti **Teslim alındı — kabul incelemesi bekleniyor** olur. Teslim alma işlemi, teslimin kabul edilmesiyle birleştirilmez.

### Adım 12 — Teslim kabulü

Ana yüklenici, sipariş ve teslim miktarını, parti kimliğini, kalite raporunu, teslim belgesini ve üretimde esas alınan şartnameyi aynı görünümden inceler.

**Teslimi kabul et** seçilince karar imzalanır ve kayda alınır. Parti **Kabul edildi**, iş emri **Tamamlandı** olur.

Ret seçeneğinde gerekçe kaydedilir, parti **Teslim reddedildi** olur ve sözleşmenin kabul koşulu tamamlanmaz.

### Adım 13 — Sözleşme koşulları ve otomatik tetikleme

Sözleşme senaryosu seçilir. Önceki işlemlerden gelen üç koşul gösterilir:

| Koşul | Bağlı kayıt |
|---|---|
| 10 adet teslim edildi | Teslim kaydı |
| Kalite kontrolü geçti | Kalite raporu |
| Ana yüklenici teslimi kabul etti | İmzalı kabul kaydı |

Bütün koşullar sağlanınca imzalı kabul ile aynı kesinleşmede tek ödeme tetikleme kaydı otomatik oluşur. Kayıt; sözleşme, parti ve kabul kaydıyla ilişkilidir. Ana sonuç **Sözleşme koşulları sağlandı**, açıklaması **Ödeme tetikleme kaydı otomatik oluşturuldu** olur.

Ayrı ödeme ekranı, finans departmanı, finans onayı veya para transferi adımı bulunmaz. Tetikleme, sözleşme sonucudur; dış bir finans sisteminde işlem başlatıldığı anlamına gelmez.

Ödeme tetikleme kaydı, gerçekleşmiş ödeme olarak gösterilmez. Aynı kabul işleminin tekrar denenmesi ikinci bir ödeme tetikleme kaydı oluşturmamalıdır.

### Adım 14 — Baştan sona denetim

Denetçi rolünde PARTİ-017 veya ilgili şartname seçilir. Bütün kayıt ilişkisi açılır:

**Yetki kontrolü → belge doğrulama → imzalar → kurum onayları → üretim → kalite raporu → sevkiyat → teslim → kabul → ödeme tetikleme kaydı.**

Her olayda ilgili kurum, yetkisi kapsamında işlem sahibi, belge sürümü, zaman bilgisi, sonuç ve işlem referansı bulunur. Uygun olaylarda blok referansı açılabilir.

**Kayıt bütünlüğünü doğrula** işlemi, olayın kayıt grubu ve Merkle köküyle bağlantısını gösterir. Sonuçlar zaman çizelgesindeki aynı olaylarla eşleşir.

Denetçi tek görünümde hangi partinin hangi belgeye göre üretildiğini, belgeyi kimlerin onayladığını, teslimi kimin kabul ettiğini ve ödeme tetikleme kaydının hangi kayıtlara dayandığını takip eder.

## 8. Olumsuz durumlar ve alternatif dallar

Olumsuz durumlar aynı senaryo içinden açılır. Yalnız bağımsız bir hata bildirimi gösterilmez; olayın belge, iş akışı ve denetim kaydına etkisi uygulanır.

| Dal | Başlatıldığı yer | Beklenen sonuç | Ana akışa dönüş |
|---|---|---|---|
| Yetkisiz erişim | Belge açılırken yetkisiz profil seçimi | İçerik açılmaz; erişim reddi gerekçesi kaydedilir | Yetkili profile geçilir; ilerleme korunur |
| Değiştirilmiş belge | Doğrulamada hazır değiştirilmiş örnek seçimi | İçerik özeti uyuşmaz; onaya gönderilemez | Orijinal belge seçilip doğrulanır |
| Eksik veya bozuk imza | İmza doğrulama örneği | İki bileşenden biri başarısız olur; işlem kabul edilmez | Geçerli imza örneğine dönülür |
| Revizyon talebi | Ana yüklenici veya son onay incelemesi | Gerekçe kaydedilir; hazır v1.1 yeni sürüm olarak açılır; v1.0 geçmişi korunur | Yeni sürüm doğrulanır ve gerekli kurum onaylarını yeniden toplar |
| Belge reddi | Kurum incelemesi | Ret ve gerekçesi kaydedilir; o sürümün onay yolu ilerlemez | Yeni revizyon oluşturularak yeniden gönderilir veya demo sıfırlanır |
| Ağ kesintisi | İşlem gönderilirken gerekli ağ katılımını engelleyen kesinti seçimi | İşlem Bekliyor durumunda kalır; kesinleşmiş gösterilmez | Bağlantı açılır; güncel yetki/sürüm/tekrar koşulları kontrol edilerek sürdürülür |
| Yetki iptali | Proje otoritesinin ID ekranı | Seçilen kullanıcının sonraki erişim ve onay girişimleri reddedilir | Başka yetkili kullanıcıyla devam edilir; geçmiş işlemler korunur |
| Teslim reddi | Teslim kabul incelemesi | Ret kaydedilir; sözleşmenin kabul koşulu açık kalır; ödeme tetikleme kaydı oluşmaz | Düzeltilmiş teslim örneği yeniden değerlendirilir |

Revizyon örneği ana akışta üretim başlamadan gösterilebilir. Önceki sürüme verilmiş onaylar yeni sürüme taşınmaz. Eski sürümün geçmişi silinmez ve geçmişte geçerli onay verilmiş olduğu bilgisi kaybolmaz.

Yetki iptali gelecekteki erişim ve işlemlere uygulanır. Daha önce görülmüş veya alınmış içeriğin geri alındığı sonucu gösterilmez.

Ağ kesintisi sonrasında tekrar deneme aynı işi iki kez tamamlamaz. Kesinti sırasında kullanıcıya bekleyen durum gösterilir. Bağlantının geri gelmesi, artık geçersiz olan bir yetkiyi veya eski belge sürümünü otomatik olarak geçerli yapmaz.

## 9. Tutarlılık kuralları

1. Rol ve ekran değiştirince aynı belge, sürüm, parti ve işlem kimlikleri korunur.
2. Senaryo seçimi veri sıfırlamaz; üç bölüm aynı hikâyenin kayıtlarını kullanır.
3. ID, imza ve iş akışı kontrolleri aynı belge ve işlem bağlamına bağlanır.
4. Teknik doğrulama, kurumun belge içeriğini onaylamasından ayrıdır.
5. Kurum kullanıcısının iş onayı, düğümlerin işlem onayıyla karıştırılmaz.
6. Belge sürümü değişince gerekli onaylar yeni sürüm için yeniden alınır.
7. Belge dosyası, zincire ilişkin kayıt görünümü ve bunların referansları ayrı tutulur.
8. İsteğin alınması, ağa gönderilmesi ve geçerli olarak kesinleşmesi ayrı durumlardır.
9. Reddedilen bir iş işlemi başarılı işlem olarak kaydedilmez. Ret olayının denetim kaydı ayrıca gösterilebilir.
10. Teslim alma ve teslim kabulü farklı işlemlerdir.
11. Ödeme tetikleme kaydı oluşması, ödemenin gerçekleşmesi değildir.
12. Sayaçlar, bildirimler, bekleyen işler ve zaman çizelgeleri ortak olaylardan güncellenir.
13. Tekrar tıklama veya yeniden deneme yinelenen onay, parti veya ödeme tetikleme kaydı üretmez.
14. Gösterilen süre ve hareketler demo davranışlarıdır; ölçülmüş Hyperledger/PQC performans sonucu olarak kullanılmaz.

## 10. Tamamlanma ölçütleri

### İşlev kapsamı

- [ ] ID: kurum/rol seçimi, geçerli yetki, yetkisiz erişim, yetki iptali ve seçici bilgi paylaşımı gösteriliyor.
- [ ] SIGN: belge bütünlüğü, çift imza, bozuk/eksik imza, sıralı onay ve revizyon gösteriliyor.
- [ ] Depolama: şifreli içerik ile ortak kayda yazılan bilgiler ayrı görünüyor.
- [ ] Ağ: işlem kontrolleri, onay, sıralama, kayıt ve kesintide bekleme gösteriliyor.
- [ ] AUDIT: erişim, ret, onay, sürüm, üretim ve teslim geçmişi takip edilebiliyor.
- [ ] Denetim ayrıntısında kayıt grubu/Merkle ilişkisi gösterilebiliyor.
- [ ] Onaylı belge üretim iş emrine bağlanıyor.
- [ ] Üretim, kalite, sevkiyat, teslim ve kabul birbirine bağlı ilerliyor.
- [ ] Sözleşme koşulları ilgili kayıtlardan besleniyor ve tamamlanınca tek ödeme tetikleme kaydı oluşturuyor.

### Sunum ve kullanım

- [ ] Bağlantı başka bilgisayarda hazır verilerle açılıyor; belge yükleme gerekmiyor.
- [ ] Beş ekran aynı ortak durumu gösteriyor.
- [ ] Rol veya senaryo değişikliği ilerlemeyi kaybettirmiyor.
- [ ] Aynı tarayıcıda sayfa yenilemesi sonrası ilerleme korunuyor.
- [ ] Başarılı akış ve olumsuz durumlar tekrar çalıştırılabiliyor.
- [ ] Bekleyen adımlar ve animasyonlar sıfırlama sonrasında eski senaryoyu değiştirmeye devam etmiyor.
- [ ] Demoyu sıfırla bütün demo kayıtlarını başlangıç durumuna döndürüyor.
- [ ] Tam ekran görünümü sunum kullanımına uygun.

Bu maddeler şu an yapılmış olarak işaretlenmemiştir. Demo geliştirildiğinde gözlenen davranış üzerinden kontrol edileceklerdir.

## 11. Ana akışın son durumu

Başarılı senaryo tamamlandığında Genel Bakış şu tutarlı durumu gösterir:

- Teknik şartname onaylı ve yürürlüktedir.
- Üretim iş emri tamamlanmıştır.
- PARTİ-017 teslim edilmiş ve kabul edilmiştir.
- Sözleşmenin üç koşulu sağlanmıştır.
- Ödeme tetikleme kaydı imzalı kabul ile birlikte otomatik oluşturulmuştur.
- Bütün ilişkili işlem geçmişi denetçi tarafından izlenebilir.

Sonraki gösterim için demo sıfırlanabilir. Yeniden başlatma, yeni bir bilgisayardaki ilk açılışla aynı başlangıç verilerini verir.

## 12. Henüz kesinleştirilmeyenler

- Seçilen teknoloji temelindeki paketlerin uyumlu sürümleri ve kurulum ayrıntıları.
- Görsel tasarım, renkler, tipografi, kesin ekran yerleşimleri ve animasyon biçimi.
- Örnek kurumların/profillerin son görünen adları.
- Hazır belgelerin tam içerikleri ve ön izleme formatı.
- Hosting sağlayıcısı, domain ve yayımlama yöntemi.
- Gerçek sunum süresine göre ana akışta hangi olumsuz dalların canlı gösterileceği.
- İnternet kesintisine karşı sunum yedeği; önceki görüşmede yerel çalışma ihtimali gündeme geldi, yöntem kesinleşmedi.

Geliştirmeye geçmeden önce bu ayrıntılar mevcut kapsamı koruyacak şekilde netleştirilebilir. Ayrı bir DB, gerçek auth, Fabric ağı veya kriptografik servis eklemek mevcut planın gereği değildir.

## 13. Proje kaynakları

Bu demo, kaynaklardaki QUANTURA-ID, QUANTURA-SIGN, QUANTURA-AUDIT modüllerini ve üç savunma odaklı uygulama senaryosunu görselleştirir:

- [Takım açıklaması](METUChain%20Qore%20-%20Takım%20Açıklaması.md)
- [Ön değerlendirme raporu](metuchainqore-ödr.md)
- [Proje sunum raporu](metuchainqore-sunumraporu.md)
- [Özet sunum raporu](metuchainqore-özetsunumraporu.md)
- [Final sunumu araştırması ve jüri hazırlığı](QUANTURA-Final-Sunum-Arastirma-ve-Juri-Hazirligi.md)
- [Üç kişilik teknoloji uzmanlaşma ve iş bölümü](QUANTURA-Uc-Kisilik-Teknoloji-Uzmanlasma-ve-Is-Bolumu.md)

Bu dosya önceki belgeleri değiştirmez. Demo kapsamına ilişkin yeni kullanıcı kararları geldiğinde güncel çalışma referansı bu dosya üzerinden güncellenmelidir.
