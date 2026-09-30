# QUANTURA Final Sunumu: Araştırma ve Jüri Hazırlığı

**METUChain Qore · Araştırma tarihi: 24 Eylül 2026 · Üç sunucu için çalışma dosyası**

Bu dosya, sunumda savunulabilecek proje anlatısını, teknoloji karşılaştırmalarını, raporlardaki düzeltmeleri, uygulama planını ve jüri cevaplarını birlikte ele alır. Öneriler, mevcut projede yapılmış değişiklikler anlamına gelmez. Kaynak kodu, çalışan sistem ve ham test sonuçları paylaşılmadığı için raporlardaki ilerleme beyanları bağımsız olarak doğrulanmış değildir.

**Okuma sırası:** Önce 1–4. bölümlerle ana anlatı ve düzeltmeler; sonra 5–9. bölümlerle teknoloji ve uygulanabilirlik; prova için 10–13. bölümler. Kaynak bağlantıları son bölümde yer alır.

## 1. Finalde savunulacak ana fikir

**Önerilen konumlandırma:** QUANTURA, kritik sektörlerde birden fazla kurumun kimlik, belge onayı ve denetim kayıtlarını ortak kurallarla yönetmesini hedefleyen; post-kuantum kriptografiye geçişi modüler biçimde ele alan, Hyperledger Fabric tabanlı izinli bir güven altyapısıdır.

Ürünün ilk kullanıcı problemi, farklı kurumların aynı belge veya işlem hakkında farklı kayıtlara sahip olması, yetkilerin doğrulanmasının zorlaşması ve uzun süre saklanan verilerin gelecekteki kriptografik tehditlere karşı korunmasıdır. Savunma sanayii bu gereksinimlerin yoğun olduğu ilk uygulama alanıdır. Sağlık, finans ve kamu, ilk pilotun başarısından sonra incelenecek genişleme alanlarıdır.

**Jürinin sunum sonunda anlaması gerekenler:**

1. Hangi kurumun hangi işini iyileştiriyorsunuz?
2. Birden fazla kurum arasında ortak kayıt neden gerekli?
3. Kuantum tehdidi sistemin hangi bileşenlerini etkiliyor?
4. Seçilen teknolojiler hangi gereksinimi karşılıyor ve neye mal oluyor?
5. Bugün hangi özellik çalışıyor; hangisi ölçülmüş; hangisi yol haritasında?
6. İlk pilotu kim kullanacak, başarısı nasıl ölçülecek ve bakımını kim üstlenecek?

### 1.1 Sunum açılışı için özgün taslak

“Kritik bir teknik belgenin kurumlar arasında dolaştığını düşünün. Her kurum belgenin aynı sürümünü mü görüyor? Onayı gerçekten yetkili kişi mi verdi? Yıllar sonra bu işlem geçmişini nasıl doğrulayacağız? QUANTURA ile bu süreci ortak bir denetim kaydına bağlıyor, kimlik ve onay mekanizmalarına post-kuantum kriptografi eklemeyi hedefliyoruz. İlk odağımız, kurumlar arası gizli belge erişimi ve çok taraflı onay akışı.”

Bu açılış bir öneridir. Gerçek demoda tedarik zinciri daha olgunsa aynı anlatı bir parça kabul belgesi etrafında kurulabilir. Çalışmayan bir akışı açılışta yapılmış gibi anlatmayın.

## 2. Verilen puanlar ve hazırlık öncelikleri

Paylaşılan dokuz kalemin toplamı **74,00/100**. Puanlar hakemlerin düşüş gerekçesini açıklamaz. Aşağıdaki iyileştirme önerileri, rapor incelemesi ve araştırmadan çıkarılan hazırlık öncelikleridir.

| Değerlendirme alanı | Puan | Kaybedilen puan | Alınan oran | Finalde sunulacak kanıt |
|---|---:|---:|---:|---|
| Proje özeti | 12,67/15 | 2,33 | %84,5 | Tek kullanıcı, tek problem, uçtan uca örnek |
| Katma değer ve yenilikçilik | 11,00/15 | 4,00 | %73,3 | PQFabric dahil dürüst karşılaştırma ve özgün katkı |
| Teknoloji kullanımı | 14,33/20 | 5,67 | %71,7 | Sürüm, algoritma, güven sınırı ve ölçüm gerekçeleri |
| Uygulanabilirlik | 11,00/15 | 4,00 | %73,3 | Canlı demo, dar pilot, kabul kriterleri |
| Yaygın etki | 7,00/10 | 3,00 | %70,0 | Pilot kullanıcısı ve ölçülebilir süreç kazanımları |
| Sürdürülebilirlik | 6,33/10 | 3,67 | %63,3 | Bakım, maliyet, gelir, algoritma güncelleme planı |
| Proje takvimi | 3,67/5 | 1,33 | %73,4 | Bağımlılık ve teslim çıktılarıyla yol haritası |
| Takım yapısı | 4,00/5 | 1,00 | %80,0 | Gerçek katkı dağılımı, sorumlu ve yedek kişiler |
| Kaynakça ve rapor düzeni | 4,00/5 | 1,00 | %80,0 | İddianın yanında birincil kaynak, okunabilir slayt |
| **Toplam** | **74,00/100** | **26,00** | **%74,0** | |

Mutlak puan açığı en yüksek başlık teknoloji kullanımıdır. Oransal olarak en zayıf başlık sürdürülebilirliktir. Teknoloji, yenilikçilik, uygulanabilirlik ve sürdürülebilirlik birlikte 17,34 puanlık açığı oluşturur. Hazırlığın çoğunu bu alanlara ayırmak mantıklıdır.

Resmî 2026 teknik şartnamesindeki ağırlıklar ön değerlendirme %10, proje sunum raporu %15, çevrim içi özet sunum %15, final sunumu %60 şeklindedir. Buna göre verilen ön değerlendirme puanı toplam sonuca 7,40 puan katkı yapar. Diğer iki aşamanın puanları bilinmiyor. Finalde 10 puanlık artış, aynı ağırlıklar geçerliyse genel toplamı 6 puan yükseltir. İlk aşamadaki dokuz alt başlığın finalde aynı ağırlıklarla kullanılacağı varsayılmamalıdır. [K01]

Resmî yarışma sayfasında final tarih aralığı 30 Eylül–4 Ekim 2026 olarak yer alıyor. İncelenen genel şartnamede sunum ve soru-cevap için kesin dakika bulamadım. Aşağıdaki 15 dakikalık akış bir prova önerisidir; takıma iletilen son final yönergesine göre ölçeklenmelidir. [K01][K02]

## 3. Problem, ihtiyaç ve neden şimdi

### 3.1 Birbirinden ayrılması gereken üç ihtiyaç

| İhtiyaç | Tipik sorun | QUANTURA'nın hedeflediği katkı |
|---|---|---|
| Ortak kayıt ve hesap verebilirlik | Farklı kurumlarda farklı sürümler, tek işletmeciye bağımlı kayıt | Çok kurumlu onay kuralları ve doğrulanabilir işlem geçmişi |
| Uzun süreli kriptografik güvenlik | Klasik açık anahtarlı sistemlerin gelecekteki kuantum saldırılarına açıklığı | İmza ve anahtar kurma bileşenlerinde PQ geçiş |
| Veri minimizasyonu | Yetki kontrolünde gereğinden fazla kişisel veya kurumsal bilginin paylaşılması | Gerektiğinde seçici açıklama veya uygun ZK ispatı |

Kuantum tehdidi tek başına blokzincir ihtiyacını ispatlamaz. Post-kuantum imzalar merkezi sistemlerde de kullanılabilir. DLT gerekçesi, bağımsız kurumların ortak işlem durumunu doğrulama ve tek bir işletmecinin değiştirme yetkisini sınırlama ihtiyacından doğar. Bu, önerilen mimarinin iş gerekçesidir.

### 3.2 Kuantum tehdidinin doğru anlatımı

Yeterli kapasitede, hata düzeltmeli bir kuantum bilgisayar, Shor algoritmasıyla RSA ve eliptik eğri temelli yapıların dayandığı problemleri çözebilir. Böyle bir sistemin ne zaman ortaya çıkacağı konusunda kesin tarih vermek doğru değildir. PQC, klasik bilgisayarlarda çalıştırılabilen ve bu tehdide karşı tasarlanan algoritmalardır. NIST'in ilk üç PQC standardı 13 Ağustos 2024'te yayımlanmıştır. [K03][K04][K05][K06]

**Gizlilik riski:** Bugün kaydedilen şifreli trafik veya arşiv, gelecekte anahtar korumasının kırılmasıyla açığa çıkabilir. “Harvest Now, Decrypt Later” esas olarak bu riski anlatır. Yalnızca imzayı değiştirmek, şifreli içeriğin gizliliğini korumaz.

**İmza riski:** Kimlik taklidi, sahte onay veya sahte yazılım güncellemesi üretme yeteneği gelecekte doğabilir. Bunun için imza, sertifika, anahtar bağlama ve zaman kanıtı zinciri birlikte ele alınmalıdır. Daha önce güvenilir zaman kanıtına bağlanmış kayıtların değerlendirilmesi, gelecekte sahte imza üretilebilmesinden ayrı bir meseledir. [K06][K18][K25][K26]

### 3.3 Neden bugün çalışılmalı?

Kurumların kriptografi envanteri çıkarması, eski yazılımları değiştirmesi ve ortaklarıyla geçişi koordine etmesi uzun sürer. İngiltere NCSC yol haritası 2028'e kadar keşif ve planlama, 2031'e kadar öncelikli geçişler, 2035'e kadar tamamlanma hedefleri verir. Bu, hazırlığın bugünden başlaması için somut bir dış örnektir; Türkiye'ye veya bütün NATO üyelerine uygulanmış bağlayıcı bir takvim olarak sunulmamalıdır. [K07]

Savunma seçiminin gerekçesi, uzun gizlilik ihtiyacı ve kurumlar arası yetki/onay ilişkileridir. “Bütün savunma şirketleri müşterimiz olacak” türü sonuçlar bu gerekçeden çıkmaz. İlk müşteriyi, belge hacmini ve satın alma sürecini görüşmelerle doğrulamak gerekir.

## 4. Mevcut raporlarda finalden önce düzeltilmesi gerekenler

| Önceki rapordaki ifade veya yaklaşım | Araştırma sonucu | Finalde kullanılabilecek düzeltme |
|---|---|---|
| “RFC 8998 uyumlu ECDSA + Dilithium” | RFC 8998, TLS 1.3 için ShangMi algoritmalarını ele alır | Bu atfı kaldırın. Hibrit terminoloji için RFC 9794 kullanılabilir; bu belge uygulamanızı sertifikalandırmaz. [K08][K18] |
| “Fabric 2.x, PBFT + DTN” | Resmî Fabric BFT ordering hizmeti v3.0 ile SmartBFT üzerinden gelmiştir | Çalışan sistemin gerçek sürümünü ve orderer tipini belirtin. Özel 2.x değişikliği varsa kodunu ve testini gösterin. [K09] |
| “Bütün mimari kuantuma dayanıklı” ve Groth16/PLONK | Groth16 ve yaygın KZG tabanlı PLONK, kuantuma dayanıklı ispat sağlamaz | PQ imza kapsamını ZK modülünden ayırın. PQ ZK için uygun STARK/FRI veya başka kanıtlanmış tasarım ayrıca değerlendirilir. [K14][K15][K16] |
| “IPFS + Kyber ile veri şifreleme” | ML-KEM ortak sır kurar; dosya şifrelemesinin kendisi değildir | ML-KEM, KDF ve AES-256-GCM gibi doğrulamalı içerik şifrelemesini ayrı gösterin. [K03] |
| “Dilithium3 = FIPS 204, 3.293 byte” | Standart ML-DSA-65 imzası 3.309 bayttır | Uygulamanın gerçekten ML-DSA mı eski Dilithium mu kullandığını doğrulayın; isim ve boyutları eşleyin. [K04] |
| “NIST seviye 3 = 128-bit kuantum eşdeğeri” | NIST güvenlik kategorisi böyle evrensel bir eşitlik değildir | “NIST kategori 3” deyin; saldırı ve kaynak modelini belirtmeden tek bit karşılığı vermeyin. [K04] |
| “NATO 2025–2030 zorunlu geçiş takvimi” | Raporda anılan 2024 strateji özeti bu tarihli genel zorunluluğu göstermiyor | “NATO kuantuma dayanıklı geçişi stratejik hedef olarak ele alıyor” ifadesi desteklenebilir. [K17] |
| “Fabric gizlilik katmanından yoksun” | Fabric kanalları ve private data collections sunar | QUANTURA'nın bu mekanizmaların üstüne hangi ilave yetki ispatını getirdiğini açıklayın. [K10] |
| “Benzer birleşik çözüm yok” | PQFabric, hibrit imzalı izinli Fabric entegrasyonunu 2020'de çalışmış | Özgünlüğü kendi iş akışı, entegrasyon, politika ve ölçülmüş katkınızla sınırlandırın. [K13] |
| “Sıfır kesinti garantisi” | Çift imza üretmek entegrasyon kesintilerini otomatik kaldırmaz | “Kademeli geçiş tasarımı; uyumluluk ve kesinti testleriyle doğrulanacak” deyin |
| “DTN sayesinde kesintide konsensüs devam eder” | Mesaj kuyruğu gerekli quorum'u oluşturmaz | Çevrim dışı kayıt kabulü ile küresel kesinleşmeyi ayrı durumlar olarak gösterin. [K09] |
| “Sahte parça girişi kriptografik olarak engellenir” | İmza, fiziksel parçanın gerçekliğini tek başına kanıtlamaz | Yetkili aktörün beyanını ve teslim geçmişini doğrular; fiziksel kontrol bağı ayrıca gerekir |
| “Tamamen yabancı yazılımdan bağımsız” | Tasarım Fabric ve uluslararası açık kaynak bileşenlere dayanıyor | Verinin, anahtarların, işletimin ve geliştirme yetkisinin yerel kontrolünü savunun |
| “KVKK uyumunu sağlar”, “yasal imza” | Hukuki sonuçlar algoritma seçiminden otomatik doğmaz | Veri yaşam döngüsü ve elektronik sertifika gereksinimleri ayrı uyum çalışmasıdır. [K27][K28] |
| Hedef TPS ve gecikmenin sonuç gibi kullanılması | Belgelerde hedefler var, ham ölçüm yok | Her metriği “ölçüldü / hedef / literatür” olarak etiketleyin |

Bu düzeltmeler önceki proje vizyonunu geçersiz kılmaz. Güvenlik iddialarını gerçekte kurulmuş bileşenlere bağlar. “Rapor sonrası teknik doğrulamada mimariyi netleştirdik” açıklaması, neyin değiştiğini ve nedenini gösteren bir sürüm tablosuyla desteklenebilir.

## 5. Teknoloji seçimleri ve alternatifleri

### 5.1 Hyperledger Fabric, merkezi veri tabanı ve diğer DLT seçenekleri

| Seçenek | Uygun olduğu ihtiyaç | Bedel veya sınırlılık | QUANTURA açısından karar gerekçesi |
|---|---|---|---|
| Merkezi veri tabanı + PKI + WORM/arşiv kaydı | Tek güvenilir işletmeci, basit yönetim | Kurumlar ortak kaydı işletmecinin kontrolünde tutar | Bu güven modeli yeterliyse daha düşük karmaşıklıkla seçilebilir |
| Hyperledger Fabric | Bilinen kurumların ortak işlem ve onay kuralları | Sertifika, peer, orderer ve politika işletimi | Çok kurumlu belge onayı için uygun başlangıç altyapısı |
| Besu + QBFT | EVM/Solidity uyumu ve izinli validator ağı | Kimlik ve belge mahremiyeti için ek tasarım | EVM uyumu gerçek zorunluluksa güçlü aday. [K12] |
| QRL ve Zond ekosistemi | PQ odaklı genel blokzincir geliştirme | Kurumsal yönetişim ve özel iş akışı ayrıca değerlendirilir | Araştırılması gereken alternatif; özellikleri kanıtsız çarpılarla dışlanmamalı. [K19] |
| PQFabric araştırması | Fabric'in PQ/klasik hibrit imzaya geçirilmesi | Güncel standart ve sürüm entegrasyonu incelenmeli | Doğrudan teknik öncül ve karşılaştırma kaynağı. [K13] |
| W3C DID/VC | Kurumlar arası doğrulanabilir kimlik bilgisi | Konsensüs, depolama veya imza algoritmasını tek başına sağlamaz | Kimlik katmanı standardı; Fabric'e rakip ürün sınıfı değildir. [K20][K21] |

**Jüriye gerekçe:** Kurumların ayrı kimlik otoritelerini, işlem onay kurallarını ve veri paylaşım sınırlarını ifade etme ihtiyacı Fabric seçimimizi destekliyor. Seçimin maliyeti, merkezi uygulamaya göre daha karmaşık işletimdir. Kurumlar aynı merkezi yöneticinin kontrolündeyse DLT avantajı azalır. Fabric'in MSP, endorsement ve private data mekanizmaları bu değerlendirmeye dayanak sağlar. [K10][K11][K22]

**Yönetişim ayrıntısı:** Tier-1/2/3 kurumsal yetki sınıfları ile orderer/peer/client teknik rolleri aynı şey değildir. Her alt yüklenici bir konsensüs düğümü olmak zorunda değildir. Kimlerin ağı değiştirebileceği, yeni üye ekleyebileceği ve kontrat güncelleyebileceği ayrıca tanımlanmalıdır. Bütün orderer'ları tek kurum yönetiyorsa bunun getirdiği güven yoğunlaşması açıkça anlatılmalıdır.

### 5.2 ML-DSA ve SLH-DSA

| Tercih | İşlev ve gerekçe | Alternatif veya bedel |
|---|---|---|
| ML-DSA-65 | Kategori 3 hedefiyle günlük belge/işlem imzası için değerlendirilebilir | Klasik imzalardan daha büyük anahtar ve imza; gerçek cihazda benchmark gerekir |
| SLH-DSA | Hash temelli farklı güvenlik varsayımıyla algoritma çeşitliliği | Genellikle daha büyük imza; seçilen parametreye göre hız/boyut farkı |
| ECDSA | Mevcut kurum yazılımlarıyla geçiş uyumu | Tek başına PQ hedefini karşılamaz |
| ML-DSA-44 veya ML-DSA-87 | Daha düşük kaynak yükü veya daha yüksek güvenlik kategorisi | İş gereksinimine göre seçilmeli; en yüksek kategori otomatik olarak en uygun seçim değildir |
| Başka PQ imza aileleri | Farklı boyut ve performans dengeleri | Standart durumu, uygulama olgunluğu ve doğrulama maliyeti incelenmeden üstünlük iddiası kurulmaz |

NIST FIPS 204'te ML-DSA-65 için açık anahtar **1.952 bayt**, standart özel anahtar kodlaması **4.032 bayt**, imza **3.309 bayt** olarak verilir. Eski Dilithium3 adıyla çalışan bir kütüphane otomatik olarak son FIPS profilini uyguluyor kabul edilmemelidir. SLH-DSA için “192” demek de eksiktir; SHA2/SHAKE ve s/f varyantı açıklanmalıdır. [K04][K05]

**Öneri:** ML-DSA'yı ana akışta; SLH-DSA'yı isteğe bağlı çeşitlendirme/uzun süreli kayıt araştırmasında tutmak MVP kapsamını azaltabilir. Bu, mevcut kodun durumu görülmeden kesinleştirilecek bir mimari değişiklik değildir.

### 5.3 Hibrit imza neden var?

Klasik sistemlerle geçişi yönetmek ve seçilen yeni algoritmanın olası sorunlarına karşı farklı güvenlik varsayımlarını bir arada tutmak için değerlendirilebilir. Ancak iki imzayı dosyaya eklemek yeterli protokol tanımı değildir. [K18]

QUANTURA için önerilen tasarım gereksinimleri:

- İki imza aynı kanonik mesajı, algoritma tanımlarını, kurum/kişi bağını ve işlem bağlamını kapsamalı.
- QUANTURA doğrulayıcısında politika “ikisi de geçerli” olmalı. “Biri geçerliyse kabul” kuralı zayıf bileşene geri düşme riski yaratır.
- Anahtarların aynı yetkili kimliğe ait olduğu kayıt süreci doğrulanmalı. PQ anahtarını değiştirme işlemi yalnızca kırılabilir klasik imzaya bağlı kalmamalı.
- Eski sistemin yalnızca klasik imzayı doğruladığı durumda aldığı güvence açıkça sınırlandırılmalı.
- Algoritma kaldırma, sürüm düşürme, anahtar yenileme ve eski belge doğrulaması için geçiş politikası bulunmalı.

### 5.4 ML-KEM ve içerik şifreleme

Önerilen dosya koruma akışında her belge için rastgele bir içerik anahtarı üretilir. Dosya AES-256-GCM gibi doğrulamalı simetrik şifrelemeyle korunur. ML-KEM ile kurulan ortak sırdan, uygun KDF ve bağlam bilgisi kullanılarak içerik anahtarını koruyan anahtar türetilir. Şifreli dosya ile kapsülleme/anahtar zarfı birlikte yönetilir. ML-KEM, KEM rolündedir. [K03]

Uygulama tasarımında AEAD nonce benzersizliği, bağlamın doğrulanan ek veriye bağlanması ve hata durumunda anahtar açığa çıkarmama kuralları da doğrulanmalıdır. Sunum düzeyindeki bu akış, incelenmiş bir kriptografik protokol veya kütüphane uygulamasının yerine geçmez.

Çok alıcılı belgede her alıcı veya yetki grubu için anahtar erişimi tasarlanmalıdır. Bir kullanıcının erişimini iptal etmek, daha önce çözdüğü veya kopyaladığı dosyayı geri alamaz. Gelecekteki erişimi kesme ile geçmişte edinilmiş bilgiyi silme farklı hedeflerdir.

Alternatif olarak kurumun mevcut KMS/HSM altyapısı kullanılabilir. Karşılaştırma, kurumun anahtar kontrolü, çevrim dışı ihtiyaçları ve PQ algoritma desteği üzerinden yapılmalıdır. Kullanılan HSM'nin ML-KEM/ML-DSA desteği model ve sürüm bazında doğrulanmalıdır; PKCS#11 desteği tek başına bunu garanti etmez. [K23]

### 5.5 ZK, Groth16, PLONK ve STARK

| Yaklaşım | Kullanım gerekçesi | Karşılığında kabul edilen sınır |
|---|---|---|
| RBAC/ABAC veya ayrı dar kapsamlı yetki belgesi | Basit kurum içi yetkilendirme | Yetki doğrulayıcıya gerekli nitelikler açıklanabilir |
| Groth16 | Sabit devrede küçük ispat ve verimli doğrulama | Devreye özgü kurulum; pairing tabanlı güvenlik; PQ değildir. [K14] |
| Yaygın KZG tabanlı PLONK | Devre değişikliklerinde daha esnek kurulum modeli | Kurulum ve eliptik eğri bağımlılığı; PQ değildir. [K15] |
| Uygun ZK-STARK/FRI tasarımı | Hash tabanlı, şeffaf kurulumlu PQ ispat yönelimi | Kanıt boyutu, kaynak tüketimi ve entegrasyon maliyeti ölçülmeli. [K16] |

“PLONK” adı tek başına bütün varyantların güvenliğini tarif etmez. Kullanılan commitment sistemi önemlidir. Aynı şekilde her STARK sistemine kendiliğinden mahremiyet veya tüm güvenlik kategorilerinde PQ garantisi yüklenmez.

Circom devre yazma aracıdır; snarkjs ispat araç zincirinin bir parçasıdır. Bunların adını yazmak, devrenin doğru kurulduğunu veya sistemin kuantuma dayanıklı olduğunu göstermez. [K24]

**Önemli entegrasyon sorusu:** ML-DSA imzalı bir credential'ın ZK devresiyle ilişkisi nasıl doğrulanıyor? ML-DSA doğrulamasını devre içine koymak ciddi maliyet doğurabilir. Alternatif olarak yetkili issuer'ın onayladığı bir commitment ağacının kökü kullanılırsa, kökün imzası, güncellenmesi ve güven modeli açıklanmalıdır. Bu tasarım tercihi henüz kod ve ölçümle gösterilmemişse “çözüldü” denmemelidir.

Örnek yetki ispatı; geçerli issuer, doğru proje, yeterli yetki, geçerlilik süresi ve iptal durumu koşullarını karşılamalıdır. Challenge, hedef doğrulayıcı ve işlem bağlamı, eski bir ispatın başka oturumda tekrar kullanılmasını engelleyecek biçimde bağlanmalıdır. Bunlar QUANTURA için önerilen test edilebilir gereksinimlerdir.

### 5.6 IPFS ve alternatif depolama

IPFS içerik adresleme ve kurumlar arasında içerik çoğaltma için değerlendirilebilir. İçeriği kendiliğinden şifrelemez; genel ağdaki içerik sağlayıcı metaverileri de mahremiyet konusu olabilir. Gizli belge senaryosunda şifreleme, özel ağ, ağ erişimi, pinning, yedekleme ve anahtar yönetimi birlikte düşünülmelidir. [K29]

| Depolama seçeneği | Seçim gerekçesi | Dikkat edilmesi gereken |
|---|---|---|
| Kurumlara özel IPFS | İçerik adresleme ve dağıtılmış kopyalar | Veri tutma/pinning, erişim sınırı, metaveri ve silme |
| S3 uyumlu kurum içi nesne deposu | Mevcut işletim ve yedekleme süreçleri | Kurumlar arası kopya ve doğrulama akışı ayrıca kurulmalı |
| Mevcut belge yönetim sistemi | Kullanıcı alışkanlığı ve entegrasyon | API, sürümleme ve anahtar saklama yetenekleri |

**Öneri:** Depolama adaptörü tasarlamak kurum kabulünü kolaylaştırır. Müşterinin mevcut güvenli belge deposunu sırf mimari şemada IPFS yazıyor diye değiştirmek gerekmeyebilir. Kanonik manifestte belge sürümü, içerik özeti ve saklama işaretçisi arasındaki bağ açık olmalıdır.

### 5.7 DID/VC, mevcut kimlik sistemleri ve API

DID kimlik/anahtar çözümleme çerçevesi, VC ise issuer-holder-verifier arasında doğrulanabilir nitelik taşıma modelidir. DID belirli bir blokzinciri zorunlu kılmaz; VC veri modeli imza algoritması veya seçici ifşa tekniğinin yerine geçmez. Kurumun verdiği yetkiyi kullanıcı kendi başına yaratamaz. [K20][K21]

Mevcut Active Directory/OIDC altyapısını kurum içi kimlik kaynağı olarak koruyup kurumlar arası yetki belgesine bağlamak, tüm kimlik sistemini değiştirmekten daha düşük geçiş maliyeti sunabilir. Bu bir entegrasyon önerisidir. Güvenilir issuer listesi, DID yöntemi, credential iptali, anahtar yenileme ve PQ doğrulama profili açıkça tanımlanmalıdır.

Go chaincode tercihi mevcut Fabric iş akışıyla uyum için gerekçelendirilebilir. Rust, kriptografi hizmetinde bellek güvenliğine katkı ve takım yetkinliği açısından düşünülebilir; tek başına kriptografik doğruluk kanıtı değildir. REST kurum entegrasyonu, gRPC servis iletişimi için seçeneklerdir. İki API tarzını aynı MVP'de kullanmak ancak somut ihtiyaca dayanıyorsa anlamlıdır. EVM katmanı için doğrulanmış gereksinim yoksa ek uyumluluk ve bakım yükü yaratır.

## 6. Jürinin anlayacağı mimari ve güven sınırları

### 6.1 Bileşenlerin sorumlulukları

| Bileşen | Sorumluluk | Tek başına sağlamadığı güvence |
|---|---|---|
| QUANTURA-ID | Güvenilir kurumun verdiği yetkiyi doğrulama | Beyanın gerçek dünyada doğru olduğunu kendi kendine öğrenme |
| QUANTURA-SIGN | Belgenin sürümüne ve işlem bağlamına bağlı onaylar | İmzalayan kişinin cihazının ele geçirilmemiş olması |
| QUANTURA-AUDIT | İşlem geçmişini doğrulanabilir kayda bağlama | Sistemin hiç görmediği erişimleri otomatik kaydetme |
| Fabric | Ortak işlem durumu ve kurumların onay politikaları | Zincir dışı verinin gerçekliği veya dosyanın erişilebilirliği |
| Şifreli depolama | İçeriği saklama ve yetkili kullanıma sunma | Belgenin yetkili kullanıcı tarafından sonradan paylaşılmaması |
| Zaman damgası/kanıt yenileme | Uzun süreli delil değerlendirmesini destekleme | Süresiz ve koşulsuz hukuki geçerlilik |

### 6.2 Önerilen örnek akış: teknik belge erişimi ve onayı

1. **Belge sahibi kurum**, belgenin belirli sürümünü kaydeder. Rastgele içerik anahtarıyla şifrelenen içerik kurumsal depoya yüklenir.
2. **İmzalanan manifest**, belge sürümünü, içerik bağını, erişim politikasını, imzalayan kimliği ve algoritma sürümünü içerir. Dosya ile imza arasındaki ilişki yeniden üretilebilir olmalıdır.
3. **Yetki isteyen kişi**, kurumunun verdiği geçerli kimlik/yetki bilgisini sunar. ZK kullanılıyorsa ispat doğrulanır; kullanılıyorsa bu katmanın klasik güvenlik sınırı belirtilir.
4. **Politika motoru**, issuer güveni, iptal durumu, işlem kapsamı ve belge sürümünü kontrol eder. Olumlu kararla yetkilendirilmiş içerik anahtarı erişimi açılır.
5. **Onay veren kurumlar**, ilgili işlem sonucunu ortak politikaya göre onaylar. Fabric'te peer onayı ile orderer'ın sıralama görevi farklıdır. [K22][K32]
6. **Denetim kaydı**, kararın hangi politika sürümüne dayandığını ve işlemin sonucunu içerir. Uygulama, yalnızca API kabulünü değil geçerli commit durumunu gösterir.
7. **Denetçi**, dosya sürümü ve onayların tutarlılığını doğrular. İçeriği görmesi gerekmiyorsa yalnızca gerekli kanıtlara erişir.

Bu akış mimari öneridir. Demo arayüzünde gerçek dosya içeriğinin, simüle kurumların ve çalışan kriptografik işlemlerin hangileri olduğu açıkça belirtilmelidir.

### 6.3 Zincire yazılacak ve zincir dışında kalacak veriler

| Zincire veya ortak kayda aday | Zincir dışında, kontrollü depoda tutulması önerilen |
|---|---|
| Rastgele işlem/belge tanımlayıcısı, sürüm | Teknik belgenin açık veya şifreli büyük içeriği |
| Uygun commitment/özet ve imza kanıtı | Özel anahtarlar, içerik anahtarları |
| Politika sürümü ve onay durumu | Açık personel bilgileri ve ayrıntılı erişim profilleri |
| Gerekli iptal/yetki durum işaretçileri | Tam credential içeriği ve hassas yetki gerekçeleri |
| Denetim için asgari olay bilgisi | Kullanımı gerekmeyen ham loglar |

Bir kişisel verinin hash'ini almak onu otomatik anonim yapmaz. Düşük olasılık uzayındaki girdiler tahmin edilebilir; başka kayıtlarla eşleme yapılabilir. Commitment tasarımı, rastgelelik, bağlantılanabilirlik ve saklama süresi birlikte değerlendirilmelidir. Bu, veri minimizasyonuna yönelik tasarım analizidir; tek başına uyum kararı değildir. [K28]

### 6.4 PQ güvenliğin uçtan uca kontrolü

| Güven yolu | Jürinin soracağı soru | Gerekli kanıt |
|---|---|---|
| Belge imzası | İmza gerçekten ML-DSA mı? | Algoritma profili, kütüphane/sürüm, test vektörleri |
| Kimlik bağlama | Bu PQ anahtarının yetkili kişiye ait olduğunu kim doğruluyor? | Kayıt/yenileme politikası ve güven kökü |
| TLS ve servis iletişimi | Trafik koruması hangi algoritmaları kullanıyor? | Gerçek bağlantı yapılandırması ve algoritma dökümü |
| Peer/orderer imzaları | Yalnızca uygulama mı PQ, ağ mesajları da mı? | MSP/BCCSP/sertifika/ordering kapsam matrisi |
| ZK katmanı | Yetki ispatının soundness varsayımı PQ mi? | Kullanılan ispat sistemi ve açık sınır |
| Anahtar saklama | Anahtarı kim okuyabilir, kayıpta ne olur? | Yedekleme, kurtarma, erişim ve rotasyon akışı |
| Zaman ve arşiv | Eski kaydın güvenilirliği nasıl korunur? | Zaman damgası, doğrulama malzemesi ve kanıt yenileme planı |

**Uygulama seviyesinde PQ imza**, başlangıç için somut bir kazanım olabilir. Ancak klasik sertifika veya konsensüs yolları devam ediyorsa bunun bütün Fabric ağı için PQ güvenliği sağladığı söylenemez. Örneğin PQ anahtar kaydı sadece klasik yönetici yetkisiyle değiştirilebiliyorsa, belge imzası çevresindeki güven zincirinde açık kalır. Bu sonuç, rapordaki sistem bileşenlerinin birlikte değerlendirilmesinden çıkarılan mimari analizdir.

### 6.5 Konsensüs ve kesintili bağlantı

Raft, çökme tipi hatalara dayanıklılık içindir. Bizans modelinde kötü niyetli veya ele geçirilmiş düğümler de hesaba katılır. Fabric'in SmartBFT desteği bu ikinci modele yöneliktir. Tolerans, uygulamadaki kullanıcı sayısına veya bütün peer'lara değil ilgili konsensüs katılımcılarına göre hesaplanır. [K09]

Klasik BFT modeli için **n ≥ 3f + 1** örnekleri: 4 orderer ile en fazla 1, 7 orderer ile en fazla 2 Bizans hata. Güvence, protokolün ağ/zamanlama ve kriptografi varsayımlarına bağlıdır. “%33 her türlü kesintide çalışır” ifadesi kullanılmamalıdır.

Önerilen kesinti durumları: **yerelde bekliyor**, **ağa gönderildi**, **geçerli olarak kesinleşti**, **reddedildi**. Bağlantı kesildiğinde yerel kayıt tutulabilir; quorum yokken kesinleşme vaat edilmez. Yeniden bağlanınca sıra, tekrar kayıt, iptal edilmiş yetki ve çakışma kontrolü yapılır. DTN veya kuyruk bu davranışı destekleyebilir; konsensüsün güven varsayımlarını ortadan kaldırmaz.

## 7. Hayata geçme potansiyeli, MVP ve pilot

### 7.1 Gerçekçi uygulanabilirlik değerlendirmesi

| Kapsam | Değerlendirme | Başarı için gerekli koşul |
|---|---|---|
| Bir belgede PQ imza üretme/doğrulama | Dar kapsamlı prototip için uygulanabilir | Doğru standart profili, test ve anahtar yönetimi |
| ID + SIGN + AUDIT ile tek iş akışı | Uygulanabilir bir öğrenci/araştırma prototipi | Sınırlandırılmış kurum, rol ve işlem kapsamı |
| Fabric ağının bütün kriptografi yollarını dönüştürme | Daha geniş entegrasyon işi | Sertifika, ağ, ordering, SDK ve işletim testleri |
| PQ ZK + kesintili ağ + yüksek ölçek + çok sektör | Aynı kısa dönem içinde yüksek kapsam riski | Aşamalı araştırma ve ayrı doğrulama paketleri |
| Savunma kurumunda gerçek üretim | Yalnızca demo ile kanıtlanamaz | Pilot ortağı, güvenlik incelemesi, kurum kabulü ve işletim sorumluluğu |

Bu değerlendirme, kod denetimi veya takvim garantisi değildir. Belgelerdeki teknoloji sayısı ve entegrasyon bağımlılıklarından çıkarılmıştır.

### 7.1.1 Final sonrasına yönelik aşamalı teslim önerisi

Takvim, mevcut kod ve ekibin ayırabileceği zamana göre güncellenmek üzere örnektir. Bir sonraki aşamaya geçişi takvimden çok kabul kanıtına bağlamak önerilir.

| Dönem | Öncelik | Çıkış kriteri |
|---|---|---|
| İlk 30 gün | Gerçek kapsamı sabitleme, standart profilleri ve yeniden kurulabilir demo | Başka ekip üyesinin kurduğu aynı build'de iş akışı ve negatif testlerin geçmesi |
| 31–60. gün | Kurum görüşmeleri, sınırlı pilot tasarımı, anahtar/yetki yaşam döngüsü | Pilot sahibi, veri sınırı, kabul ölçütü ve entegrasyon sorumlusunun belirlenmesi |
| 61–90. gün | Kontrollü pilot ve ölçüm | Pilot koşullarında sonuç, maliyet ve kalan güvenlik işlerinin raporlanması |
| Sonraki karar kapısı | Daha geniş üretim veya araştırma kapsamı | Güvenlik değerlendirmesi, işletim sahipliği ve kurum kabulü |

Native PQ Fabric dönüşümü, yeni bir PQ ZK katmanı ve DTN araştırması bağımsız alt projelere ayrılabilir. Birbirine bağımlı her araştırma bileşenini ilk pilotun zorunlu koşulu yapmak teslim riskini büyütür.

### 7.2 Önerilen ilk pilot

**Senaryo:** Üç kurumu temsil eden, gerçek gizli bilgi içermeyen teknik belge erişimi ve onayı. Belgeleri sentetik oluşturun. Gerçek kurumlarla anlaşma yoksa “SSB/ASELSAN ortağımız” yerine “otorite, ana yüklenici, alt yüklenici rollerini simüle ediyoruz” deyin.

**Asgari kapsam:** Bir belge türü, bir yetki kuralı, bir sıralı onay akışı, bir iptal akışı ve bir denetçi görünümü. Kimliğin düzenlenmesi ve belgenin doğrulanması dahil uçtan uca yol çalışmalı. Diğer iki savunma senaryosu genişleme örneği olarak kalabilir.

**Önerilen kabul kriterleri:**

- Değiştirilmiş belge veya bozuk imza tanımlı testlerin tamamında reddediliyor.
- Yetkisi olmayan ve yetkisi iptal edilen kullanıcı erişemiyor.
- Farklı belge sürümüne verilmiş onay yeni sürüme taşınamıyor.
- Politika değişikliği geçmişteki kararın dayanağını görünmez kılmıyor.
- Aynı isteğin tekrar gönderilmesi çift onay veya çift ödeme talebi üretmiyor.
- Depo veya ağ erişilemediğinde kullanıcıya doğru durum gösteriliyor.
- İşlem geçmişinin doğrulanması uygulama ekranından bağımsız olarak yapılabiliyor.

Bu maddeler hedef kabul kriterleridir. Test edilmeden “geçti” olarak işaretlenmemelidir.

### 7.3 Kurum görüşmelerinde doğrulanacak sorular

| Görüşülecek rol | Soru | Tasarıma etkisi |
|---|---|---|
| Belge/süreç sahibi | Ayda kaç belge, kaç kurum, kaç onay var? | Gerçek iş yükü ve MVP kapsamı |
| Bilgi güvenliği | Mevcut imza, KMS/HSM ve kimlik altyapısı nedir? | Entegrasyon ve PQ geçiş sınırı |
| Denetim birimi | Bir işlem geçmişini çıkarmak bugün ne kadar sürüyor? | Ölçülebilir fayda başlangıç değeri |
| Sistem işletimi | Kesinti, yedekleme ve veri konumu gereksinimleri neler? | Dağıtım ve kurtarma tasarımı |
| Satın alma/ürün sahibi | Başarılı pilot hangi koşulda üretime geçer? | Ödeme yapan taraf ve kabul süreci |

Görüşme yapılmadıysa sonuç uydurulmaz. Sunumda bu soruların pilot keşif planı olduğu belirtilir.

### 7.4 Güncel ilerlemenin dürüst gösterimi

Belgeler kriptografi iş paketinde yaklaşık %40, zincir iş paketinde tasarım düzeyinde yaklaşık %10 ilerleme bildiriyor. Bunlar önceki rapor beyanlarıdır; final günündeki gerçek durumu gösterdikleri varsayılamaz.

| Özellik | Önceki belgede | Final için istenecek doğrulama |
|---|---|---|
| Dilithium/ML-DSA | Prototip | Kod sürümü, algoritma kimliği, imza doğrulama testi |
| SLH-DSA/SPHINCS+ | Bir yerde başlanmış, sonuçta prototip geliştirilmiş olarak geçiyor | Tamamlanan fonksiyonlar ve parametre seti |
| Hibrit imza | Prototip | Aynı mesaja bağlama ve iki imzayı zorunlu kılan test |
| ZK | Devre taslağı, referans süre | Devre, kurulum, gerçek donanım ve negatif test |
| Fabric entegrasyonu | Planlandı/tasarım | Gerçek ağ topolojisi ve geçerli commit kanıtı |
| Üç modül | Şema/plan | Uçtan uca kullanım videosu ve canlı akış |
| Performans | Hedef | Ham log, yapılandırma ve yeniden üretilebilir komut |

İlerleme yüzdesi yerine “çalışıyor”, “test ediliyor”, “tasarlandı”, “planlandı” durumları ve kanıt bağlantıları daha değerlendirilebilir olur. TRL için de hangi ortamda hangi işlevin doğrulandığı açıklanmalıdır; ekran görüntüsü tek başına yüksek TRL iddiasını desteklemez.

## 8. Performans, güvenlik ve kanıt planı

### 8.1 Hedeflerin ölçülebilir tanımı

Rapordaki **100 düğüm, ≥1.000 TPS ve ≤500 ms** değerleri hedef olarak korunabilir; ancak düğüm türü, donanım, iş yükü ve gecikme tanımı olmadan kıyas yapılamaz. Genel bir “Fabric 3.500 TPS” değerini sabit ürün kapasitesi gibi kullanmayın.

| Metrik | Nasıl tanımlanmalı? | Sunumda kanıt |
|---|---|---|
| İşlem/saniye | Başarıyla geçerli commit alan iş işlemleri/s | Gönderilen, reddedilen, geçersiz ve başarılı sayıları |
| Gecikme | İstekten geçerli commit olayına kadar süre | p50, p95, p99 ve örnek sayısı |
| İmza/doğrulama | Algoritma, mesaj boyutu, cihaz ve eşzamanlılık sabit | ECDSA, PQ ve hibritin aynı ortamda kıyası |
| ZK üretim/doğrulama | Devre/constraint sayısı ve public input sayısı | Donanım, araç sürümü, süre ve bellek |
| Depolama | İşlem başına bayt ve çoğaltma sayısı | Günlük büyüme tahmini ve ölçülen kayıt boyutu |
| Kesinti | Kaybın türü, süresi ve quorum durumu | Toparlanma süresi, bekleyen işler, tekrar sayısı |
| Gizlilik | Kimin hangi bilgiyi görebildiği | Rol bazlı erişim çıktıları ve metaveri analizi |

Önerilen test yöntemi: aynı makine/ağ koşulunda klasik imza baz çizgisi, yalnız PQ imza, hibrit imza ve ZK eklenmiş akış ayrı çalıştırılır. Isınma etkisi ayrılır; tekrar sayısı ve varyasyon raporlanır. Küçük topoloji testi önce doğruluk için, büyük topoloji testi ölçek iddiası için kullanılır. Bütün düğümler aynı bilgisayardaysa bu açıklanır.

100 peer ile 100 orderer aynı yükü üretmez. ZK kanıt üretiminin istemcide mi sunucuda mı yapıldığı ve 500 ms hedefinin bu süreyi kapsayıp kapsamadığı ayrıca belirtilmelidir.

### 8.2 İmza boyutunun somut etkisi

ML-DSA-65'in tek imzası 3.309 bayttır. **Varsayımsal olarak sürekli 1.000 işlem/saniye ve her işlemde bir böyle imza** saklanırsa yalnız imzalar yaklaşık **285,9 GB/gün** ham veri üretir: 3.309 × 1.000 × 86.400. Sertifikalar, klasik imza, kanıtlar ve kopyalar dahil değildir. Bu değer QUANTURA ölçümü değildir; kapasite hedefinin depolama boyutunu görünür kılan bir hesap örneğidir. [K04]

Merkle toplulaştırma, uygun olaylar için tek kökün imzalanmasını sağlayabilir. Fakat bütün olayların doğruluğunu kendiliğinden ispatlamaz; inclusion proof, batch sınırı, kök imzası ve zaman bilgisi saklanmalıdır. Bağımsız kullanıcı onaylarının tek servis imzasına dönüştürülmesi, imzalayanların hesap verebilirliğini değiştirebilir. Bu nedenle optimizasyonun hangi kayıt türlerine uygulandığı açıklanmalıdır.

### 8.3 Güvenlik kapsamı

Önerilen tehdit modeli; ağ trafiğini kaydeden dış aktörü, yetkisiz kullanıcıyı, ele geçirilmiş hesabı, kötü niyetli kurum düğümünü ve gelecekte yeterli kuantum kapasitesine sahip aktörü kapsar. Her biri aynı saldırgan değildir ve aynı önlemle çözülmez.

| Kontrol | Önerilen negatif test | Kanıtladığı sınırlı özellik |
|---|---|---|
| Belge bütünlüğü | Dosyada tek alan değişikliği | İmzalanan sürümle uyuşmazlığın fark edilmesi |
| Hibrit doğrulama | PQ imzası eksik veya hatalı | Klasik bileşene sessiz geri düşülmemesi |
| Yetki iptali | Daha önce geçerli belgeyle yeni erişim | Güncel yetki kontrolü |
| İspat tazeliği | Eski ispatı farklı işlemde tekrar sunma | İşlem/challenge bağlama |
| Anahtar yenileme | Eski anahtarla yeni işlem | Rotasyon politikasının uygulanması |
| Ağ kesintisi | Quorum kaybı | Yanlış kesinleşme gösterilmemesi |
| Denetim | Yerel logun zincir kaydıyla uyuşmaması | Görülen değişikliğin tespit edilebilmesi |

NIST test vektörleri algoritma uygulamasını doğrulamaya yardımcı olur. Ürünün NIST tarafından sertifikalandığı anlamına gelmez. Devre testleri de ZK sisteminin soundness/tamlık/zero-knowledge özelliklerine yeni bir biçimsel ispat sunulduğu anlamına gelmez. Kütüphane incelemesi, protokol analizi ve bağımsız değerlendirme ayrı çalışmalardır. Open Quantum Safe'in kendi güvenlik açıklaması da prototip entegrasyonlarını üretim garantisiyle eşitlememeyi gerektirir. [K30]

## 9. Sürdürülebilirlik, ticarileşme ve etki

### 9.1 Kim kullanır, kim öder?

İlk müşteri hipotezi, birden fazla tedarikçiyle belge/onay alışverişi yapan bir ana yüklenici veya konsorsiyumdur. Günlük kullanıcı mühendis ya da belge sorumlusu olabilir; satın alma kararı bilgi güvenliği ve süreç sahibinden gelebilir. Kullanıcı ile bütçe sahibini ayırmak gerekir. Bu bir müşteri hipotezidir, doğrulanmış satış fırsatı değildir.

Önerilen ilk teklif, dar kapsamlı kurum içi/kurumlar arası pilot, entegrasyon ve destek paketidir. Gerçek ödeme entegrasyonu tamamlanmadan “otomatik ödeme yaptık” yerine “ödeme talebi/onay tetikleyicisi ürettik” denmelidir. Banka veya ERP sistemindeki işlem için ayrı yetki, hata ve mutabakat akışı gerekir.

### 9.2 Gelir modeli ve açık kaynak

| Gelir kalemi | Müşterinin aldığı değer | Doğrulanacak varsayım |
|---|---|---|
| İlk kurulum ve entegrasyon | Mevcut kimlik/belge sistemine bağlantı | Gerçek entegrasyon süresi ve müşteri bütçesi |
| Bakım ve destek sözleşmesi | Sürüm, olay müdahalesi, güvenlik güncellemeleri | Destek kapsamı ve personel kapasitesi |
| Kurumsal yönetim özellikleri | Politika, raporlama ve çok kurumlu işletim | Ücretli özellik için ödeme isteği |
| Kriptografi geçiş değerlendirmesi | Envanter, geçiş planı ve uyumluluk testleri | Takımın bu hizmeti verecek uzmanlık ve sorumluluğu |

Açık kaynak çekirdeğin kendi lisansı kapsamında kullanım hakkı korunur. “MIT/Apache açık kaynak” ile aynı çekirdeği kullanabilmek için zorunlu node lisansı iddiası birlikte belirsiz bırakılmamalıdır. Ücretli desteğin, ayrı kurumsal modülün veya hizmetin kapsamı açık yazılmalıdır. Lisans envanteri ve üçüncü taraf bildirimleri ürünün parçasıdır.

### 9.3 Maliyet modelinin iskeleti

**Pilot toplam maliyeti = geliştirme/entegrasyon emeği + altyapı + anahtar yönetimi + güvenlik değerlendirmesi + işletim/destek + süreklilik giderleri.**

| Kalem | Hesaplama girdisi |
|---|---|
| Geliştirme | Rol bazlı kişi-gün × ilgili maliyet |
| Düğüm işletimi | Peer/orderer sayısı, vCPU, RAM ve aylık çalışma |
| Depolama | Günlük kayıt boyutu × saklama süresi × kopya sayısı |
| Yedekleme | Kurtarma noktası, ayrı kopya ve test sıklığı |
| KMS/HSM | Seçilen ürün/hizmet, PQ desteği ve entegrasyon |
| Güvenlik | Kod/devre/protokol incelemesi ve yeniden test |
| Destek | İzleme, güncelleme, çağrı ve olay müdahalesi emeği |

Fiyat teklifi ve gerçek iş yükü olmadan kesin TL tutarı verilmemelidir. “Açık kaynak olduğu için maliyet yok” savunması yapılmamalıdır. İlk pilotla işletim yükü ölçülmeli; müşteri kazanımının destek maliyetini karşılayıp karşılamadığı test edilmelidir.

### 9.4 Finansman ve kurum ilişkileri

TÜBİTAK 1507'nin resmî açıklaması Türkiye'de yerleşik KOBİ ölçeğindeki sermaye şirketlerini başvuru sahibi olarak tanımlar. Öğrenci takımı olmak tek başına bu koşulu karşılamaz. Kuruluş yapısı ve çağrı uygunluğu ayrıca incelenmelidir. Bir destek programını kaynak olarak anmak, finansman alınmış veya ortaklık kurulmuş anlamına gelmez. [K31]

SSB, TÜBİTAK BİLGEM ve adı geçen şirketler için “hedef paydaş”, “görüşme yapıldı”, “pilot mutabakatı var”, “sözleşme var” durumları ayrılmalıdır. Belgelenmiş ilişki olmadan kurum logosu iş birliği izlenimi yaratacak biçimde kullanılmamalıdır.

### 9.5 Teknik ve çevresel süreklilik

Kripto çevikliği; algoritmanın, sürümün, anahtar kimliğinin ve doğrulama politikasının kayda bağlanmasıyla somutlaşır. Eski kayıtları hangi sürümün doğrulayacağı, güvenlik açığında geçişin nasıl yapılacağı ve doğrulama malzemesinin nerede tutulacağı açıklanmalıdır. NIST'in FIPS sayfaları yayımdan sonra errata notları da içerir; sabit bir algoritma adı yazmak sürekli uyumluluk yerine geçmez. [K03][K04]

Bakım için her kritik bileşene sorumlu ve yedek kişi, bağımlılık envanteri, sürüm güncelleme süreci, güvenlik bildirimi kanalı ve kurtarma tatbikatı önerilir. Üniversiteden ayrılma veya takım değişimi durumunda repo erişimi, dokümantasyon ve anahtar sahipliği devredilebilir olmalıdır.

PoW madenciliği kullanılmaması olumlu bir tasarım özelliğidir. Buna rağmen “enerji maliyeti yok” veya ölçülmemiş çevre kazanımı denmemelidir. Düğüm sayısı, depolama büyümesi ve yoğun kriptografik hesapların kaynak tüketimi izlenebilir. Özellikle az işlemli pilotta 100 düğüm kurmanın iş gerekçesi sorgulanmalıdır.

### 9.6 Ölçülebilir etki

| Boyut | Pilot öncesi/sonrası ölçülebilecek değer |
|---|---|
| Operasyon | Belge onayı için geçen süre ve manuel adım sayısı |
| Denetim | Bir işlemin kanıt paketini hazırlama süresi |
| Entegrasyon | Yeni kurumun sisteme alınması için kişi-gün |
| Güvenlik işletimi | Yetki iptalinin tüm erişim noktalarına yansıma süresi |
| Kriptografi geçişi | Envanterde hangi işlem yollarının PQ kapsama alındığı |
| Mahremiyet | Yetki kontrolünde açıklanan niteliklerin sayısı/kapsamı |

Ulusal nüfusu veya toplam sektör firma sayısını doğrudan ürün etkisi olarak sunmak yerine, pilotta kaç kurum ve süreç için sonuç üretildiği gösterilmelidir. Gerçek ölçüm yoksa bunlar etki hedefleridir.

## 10. Sunuma eklenmesi gereken diğer başlıklar ve cevapları

| Başlık | Neden jüri açısından önemli? | Verilecek cevap veya gösterilecek çıktı |
|---|---|---|
| Özgün katkı sınırı | Bileşen birleştirmekle araştırma katkısı farklıdır | Takımın geliştirdiği protokol/politika, adaptör veya iş akışı ve karşılaştırmalı sonucu |
| Önceki yıl projesinden fark | METUChain deneyimi ile QUANTURA'nın kapsamı karışabilir | Önceki izlenebilirlik deneyiminden alınan yetkinlik ve bu yılın yeni çıktıları |
| Tehdit modeli | “Güvenli” sözcüğü tek başına ölçülemez | Korunan varlıklar, saldırganlar ve açık kapsam sınırı |
| Güven kökü ve yönetişim | Kurumları ve anahtarları kimin yetkilendirdiği belirleyicidir | Üye ekleme, anahtar değişimi ve politika güncellemesinde onay kuralları |
| Anahtar kaybı/çalınması | Güçlü algoritma kötü anahtar yönetimini telafi etmez | İptal, rotasyon, kurtarma ve geçmiş doğrulama akışı |
| Gizlilik ile denetim dengesi | Herkese açık kimlik kaydı ZK amacını zayıflatabilir | Rol bazlı görünürlük, sınırlı açılabilir denetim, metaveri minimizasyonu |
| Zamanın güvenilirliği | Blokta yer alan zaman, otomatik güvenilir zaman kanıtı değildir | Kullanılan zaman kaynağı ve varsa TSA entegrasyonu |
| Uzun süreli delil | “20 yıl sonra doğrularız” iddiası bakım gerektirir | Doğrulama malzemesinin saklanması ve kanıt yenileme planı. [K25][K26] |
| Hukuki imza | Kriptografik doğrulama ve mevzuat statüsü ayrı değerlendirilir | Nitelikli sertifika ve sağlayıcı entegrasyonunun gerçek durumu. [K27] |
| Veri silme | Zincir kaydıyla veri yaşam döngüsü gerilim yaratır | Asgari zincir verisi, kontrollü saklama ve silme/anonimleştirme değerlendirmesi. [K28] |
| Gerçek dünya beyanı | Kaydın doğruluğu sisteme veri giren aktöre bağlı olabilir | Yetkili kaynak, fiziksel kabul ve bağımsız kontrol süreçleri |
| Olay müdahalesi | Sistemin hatada nasıl davrandığı ürün olgunluğunu gösterir | Güvenli duruş, erişim kapatma, kurtarma ve yeniden doğrulama |
| Bağımlılık ve lisanslar | Yerel işletim için bakım sahipliği gerekir | Bileşen listesi, sürümler, lisanslar, güncelleme sorumlusu |
| Kullanıcı deneyimi | Çok karmaşık güvenlik iş akışı benimsenmeyebilir | Günlük kullanıcının kaç işlem yaptığı, hata mesajları ve eğitim ihtiyacı |

Önceki yıl başarısı anlatılırken resmî yarışma sayfası 2025 üçüncüsü olarak METUChain'i listeliyor. Bu başarı deneyim kanıtı olabilir; mevcut QUANTURA bileşenlerinin test edildiğinin yerine kullanılamaz. [K02]

## 11. Üç kişilik final sunum akışı

Sunum bir ortak hikâye olarak ilerlemeli. Konuşmacıları “problem ve ürün”, “mimari ve demo”, “kanıt ve uygulama” sorumluluklarına ayırmak, her geçişte bağlamın yeniden kurulmasını önler. İsimler ve gerçek uzmanlıklar bilinmediği için aşağıdaki görevler rol önerisidir.

### 11.1 On beş dakikalık prova taslağı

**Resmî süre varsayımı değildir.** Toplam 14 dakika içerik ve 1 dakika geçiş/aksaklık payı içerir. Soru-cevap için organizasyonun ayırdığı süre ayrıca uygulanır.

| Slayt | Başlık | Ana mesaj ve gösterim | Sorumlu | Süre |
|---:|---|---|---|---:|
| 1 | Kurumlar arası belge problemi | Tek bir belge üzerinden kullanıcı ve sorun | Sunucu 1 | 0:55 |
| 2 | Kuantum geçişi ihtiyacı | İmza/gizlilik ayrımı, standartların varlığı | Sunucu 1 | 0:50 |
| 3 | QUANTURA'nın iş akışı | ID, SIGN ve AUDIT'in aynı işlemi tamamlaması | Sunucu 1 | 1:00 |
| 4 | Alternatifler ve özgün katkı | Merkezi çözüm, Fabric, PQFabric karşılaştırması | Sunucu 1 | 1:15 |
| 5 | Mimari ve veri akışı | Zincir, depolama, kimlik ve güven sınırı | Sunucu 2 | 1:20 |
| 6 | Kriptografi ve altyapı kararları | Seçim, gerekçe, kabul edilen maliyet | Sunucu 2 | 1:10 |
| 7 | Güvenlik kapsamı | Gerçekte PQ olan yollar ve kalan işler | Sunucu 2 | 1:10 |
| 8 | Çalışan demo | Yetkili erişim/onay ve bir reddedilen işlem | Sunucu 2 | 2:20 |
| 9 | Ölçüm ve doğrulama | Gerçek sonuçlar, donanım ve hedeflerden fark | Sunucu 3 | 1:10 |
| 10 | Pilot ve iş modeli | İlk müşteri hipotezi, kabul kriteri, bakım | Sunucu 3 | 1:10 |
| 11 | Takım ve yol haritası | Gerçek katkılar, engeller, sonraki teslimler | Sunucu 3 | 1:00 |
| 12 | Etki ve kapanış | Gösterilen kazanım ve sıradaki doğrulama | Sunucu 3 | 0:40 |
| | Geçiş ve aksaklık payı | Ayrılmış tampon | Ortak | 1:00 |
| | **Toplam** | | | **15:00** |

Kısa süre verilirse teknoloji ayrıntıları ek slayta taşınır. Problem, özgün katkı, demo, ölçüm ve uygulanabilirlik ana akışta kalmalıdır. Üç kişi aynı algoritmayı farklı sözlerle yeniden açıklamamalıdır.

**Geçiş cümlesi 1:** “Bu iş akışını neden ortak bir altyapıda ele aldığımızı anlattık. Şimdi kimlik, belge ve denetim adımlarının sistemde nasıl bağlandığını göstereceğiz.”

**Geçiş cümlesi 2:** “Bu örnekte çalışan akışı ve doğrulama sınırlarını gördük. Şimdi ölçümlerimizi ve bunu ilk kurumsal pilota nasıl taşıyacağımızı paylaşacağız.”

**Kapanış taslağı:** “QUANTURA'nın hedefi, kurumlar arası kritik işlemleri doğrulanabilir biçimde yönetirken post-kuantum geçişini uygulanabilir adımlara bölmek. Finalde gösterdiğimiz kapsamı ölçümlerle destekliyor, sonraki aşamada aynı akışı sınırlı bir kurum pilotunda doğrulamayı hedefliyoruz.” Son cümle, gerçek demo ve pilot durumuna göre güncellenmelidir.

### 11.2 Canlı demo yönetimi

Demo başlangıç durumu önceden hazırlanır. İnternet bağımlılığı mümkün olduğunca azaltılır. Sistem yerelde çalışıyorsa bu açıkça belirtilir; yerel gösterim, kurumlar arası saha pilotu olarak sunulmaz.

1. Belge ve kurum rollerini tek ekranda tanıtın.
2. Yetkili kullanıcının erişimini veya onayını gösterin.
3. Belgeyi değiştirilmiş sürümle ya da iptal edilmiş yetkiyle deneyin; sistemin reddini gösterin.
4. Denetim ekranında kararın hangi kayda bağlandığını gösterin.
5. Ölçüm ekranına geçerken canlı akışın neyi ispatladığını bir cümleyle söyleyin.

Yedek olarak aynı build'in kısa videosu ve ekran görüntüleri hazırlanabilir. Yedek videoya geçildiğinde bunun önceden alınmış kayıt olduğu söylenir. Canlı hata oluşursa teknik kişi kısa durum bilgisi verir, diğer sunucu anlatıyı sürdürür. Uzun süre ekranda hata ayıklamak yerine ayrılmış yedek akış kullanılmalıdır.

### 11.3 Soru-cevap sahipliği

| Konu | İlk cevaplayan | Yedek |
|---|---|---|
| Problem, müşteri, özgünlük | Sunucu 1 | Sunucu 3 |
| Kriptografi, ZK, konsensüs | Sunucu 2 | Teknik hazırlığı olan diğer sunucu |
| Test, canlı demo sonucu | Testi gerçekten yapan kişi | Sunucu 2 |
| İş modeli, pilot, takvim | Sunucu 3 | Sunucu 1 |
| Takım katkısı | İlgili katkının sahibi | Kaptan |

Cevap düzeni: önce 1 cümle doğrudan yanıt, ardından kanıt, son olarak kapsam sınırı. Bilinmeyen soruda “Bu koşulu henüz test etmedik; mevcut sonucumuz şu kapsamı içeriyor” demek teknik açıklıktır. Konuşmayı diğer kişiye devretmeden önce tek bir cümleyle onun hangi ayrıntıyı tamamlayacağını belirtin.

## 12. Jürinin sorabileceği sorular ve cevap taslakları

Aşağıdaki cevaplar prova metnidir. “Uyguladık”, “ölçtük” veya “kullanıyoruz” ifadeleri ancak gerçek sistemle doğrulandıktan sonra kullanılmalıdır.

**1. Projeniz tek cümleyle nedir?**

QUANTURA, kurumlar arası kimlik, belge onayı ve denetim süreçlerini izinli bir ortak kayıt üzerinde birleştiren, post-kuantum kriptografiye geçişi hedefleyen bir altyapıdır.

**2. Tam olarak kimin hangi sorununu çözüyorsunuz?**

İlk kullanıcı hipotezimiz, farklı kurumlarla teknik belge alışverişi yapan ekiplerdir. Doğru sürümün, yetkili onayın ve işlem geçmişinin doğrulanmasını aynı akışta yönetmeyi hedefliyoruz. Gerçek hacim ve süreç maliyetini pilot keşfinde doğrulayacağız.

**3. Neden sıradan bir veri tabanı yeterli değil?**

Tek güvenilir işletmeci kabul ediliyorsa veri tabanı yeterli olabilir. Bizim DLT gerekçemiz, bağımsız kurumların ortak durumu kendi doğrulama ve onay kurallarıyla paylaşmasıdır. Ek işletim maliyetini bu gereksinimle gerekçelendiriyoruz.

**4. Kuantum bilgisayarlar bugün bütün şifreleri kırıyor mu?**

Hayır. Tehdit, yeterli kapasitede bir kuantum bilgisayarın gelecekte klasik açık anahtarlı yapıları kırabilmesidir. Hazırlık gerekçesi veri gizlilik ömrü ve geçişin uzun sürmesidir. [K06]

**5. Bir kuantum bilgisayarına ihtiyacınız var mı?**

Hayır. Kullanılan PQ algoritmaları klasik bilgisayarlarda çalışır. Projede ölçülen şey gerçek cihazlarda algoritma ve iş akışı performansıdır.

**6. İmza ile şifreleme arasındaki fark nedir?**

İmza, kaydın bütünlüğünü ve hangi anahtarla onaylandığını doğrulamaya yarar. İçerik gizliliği için ayrıca şifreleme ve anahtar yönetimi gerekir. QUANTURA'nın bu iki yolu ayrı tarif etmesi gerekir. [K03][K04]

**7. Neden ML-DSA?**

Standartlaşmış bir PQ imza ailesi olduğu ve hedef güvenlik kategorisiyle gerçek performansı karşılaştırılabildiği için güçlü bir adaydır. Tercihi kendi iş yükümüzdeki süre, bellek ve imza boyutuyla desteklemeliyiz. [K04]

**8. Neden SLH-DSA'yı da koydunuz?**

Farklı matematiksel temele dayanan imza seçeneği çeşitlilik sağlar. Fakat her işlemde zorunlu kullanımının maliyeti vardır. Mevcut MVP'deki rolünü ve seçilen parametre setini açıkça sınırlandırıyoruz. [K05]

**9. İki imza kullanmak neden güvenliği artırıyor?**

Doğru kurulmuş hibrit tasarımda aynı kimlik ve mesaj için iki bileşenin de doğrulanması istenir. Bir imza eksikken diğerini kabul etmek veya anahtar bağını zayıf bırakmak beklenen faydayı ortadan kaldırabilir. [K18]

**10. Neden doğrudan yalnız PQ imza kullanmıyorsunuz?**

Hibrit yaklaşım mevcut kurum sistemleriyle geçişi ve algoritma çeşitliliğini yönetmek için düşünülebilir. Ek maliyet doğurur. Eski sistemlere ihtiyaç kalmadığında yalnız PQ profilinin kullanılması politika kararı olabilir.

**11. PQFabric varken sizin yeniliğiniz nerede?**

PQFabric'i teknik öncül olarak kabul ediyoruz. Farkımızı kurumlar arası yetki, belge onayı ve denetim iş akışıyla, geliştirdiğimiz entegrasyonlarla ve ölçülen sonuçlarla göstermeliyiz. Henüz ölçülmemiş farklılıkları hedef olarak anlatıyoruz. [K13]

**12. Fabric neden seçildi?**

Kurum kimlikleri, ortak onay kuralları ve veri paylaşım sınırları için uygun mekanizmalar sunuyor. Bu seçimi, mevcut ekip deneyimi ve pilotun kurumlar arası modeliyle birlikte değerlendiriyoruz. [K10][K11][K22]

**13. Besu veya EVM neden değil?**

Besu, EVM uyumu gerektiğinde güçlü alternatiftir. İlk pilotun ana ihtiyacı kurumsal belge/onay politikasıysa Fabric tercihimiz açıklanabilir. Solidity uygulamalarını yeniden kullanma zorunluluğu doğarsa karar yeniden değerlendirilir. [K12]

**14. Hangi konsensüsü gerçekten kullanıyorsunuz?**

Bu soruya çalışan sürüm ve yapılandırmayla cevap verilmelidir. Fabric 2.x için Raft kullanılıyorsa Raft, özel BFT değişikliği varsa o değişiklik söylenir. SmartBFT'nin resmî desteği v3.0 ile başlamıştır. [K09]

**15. Bağlantı kesilince sistem nasıl çalışıyor?**

Yerel kayıtlar beklemeye alınabilir. Ağın gereken katılımcıları haberleşemiyorsa küresel kesinleşme gösterilmez. Bağlantı geldiğinde kayıtlar yeniden doğrulanıp ortak duruma işlenir.

**16. Sisteminizin tamamı kuantuma dayanıklı mı?**

Cevap uygulanan kapsama bağlıdır. Yalnız belge imzasında PQ varsa bunu söyleriz. Sertifikalar, TLS, ordering ve ZK incelenmeden uçtan uca PQ güvenliği iddiasında bulunmayız.

**17. Groth16 kuantuma dayanıklı mı?**

Hayır. Mevcut Groth16 yaklaşımı pairing temelli güvenliğe dayanır. Kullanılıyorsa klasik tehdit modelinde gizlilik/kanıt modülü olarak sınırını belirtiyoruz; PQ ispat katmanı ayrı bir geliştirme hedefidir. [K14]

**18. ZK gerçekten gerekli mi?**

Bir kurumun diğerine ayrıntılı kimlik bilgisi vermeden belirli yetki koşulunu ispatlaması gerekiyorsa değerli olabilir. Basit rol kontrolünde standart yetkilendirme yeterli olabilir. ZK kullanımını her işlem için zorunlu tutmak gerekmiyor.

**19. Yetkili kişinin kim olduğunu hiç kimse bilmeyecek mi?**

Hayır. Gizlilik görünürlük politikasına bağlıdır. Doğrulayıcı yalnız gerekli koşulu görebilirken yetkili denetçinin sınırlı koşullarda işlem sahibini ilişkilendirebilmesi gerekebilir. Bu açılabilirliğin yetkisi ve kaydı tasarlanmalıdır.

**20. IPFS'e koyunca dosya güvenli oluyor mu?**

Tek başına olmuyor. İçerik önceden şifrelenmeli; erişim, anahtar, ağ ve kopya saklama politikaları kurulmalıdır. Kurumsal nesne deposu da aynı iş gereksinimi için değerlendirilebilir. [K29]

**21. Anahtar çalınırsa blokzincir ne yapabilir?**

Çalınan geçerli anahtarla işlem yapılmasını algoritma tek başına engellemez. İptal, rotasyon, ek onay ve olay müdahalesi gerekir. Anahtarın ele geçirilmesinden önceki/sonraki işlemlerin değerlendirilmesi ayrıca yapılır.

**22. Yanlış bilgi zincire girerse doğru hale mi gelir?**

Hayır. Sistem, hangi yetkili aktörün hangi beyanı verdiğini ve sonradan değiştirilip değiştirilmediğini izler. Fiziksel parça veya teslim bilgisi için bağımsız kabul ve doğrulama süreçleri gerekir.

**23. Akıllı kontrat otomatik para mı gönderiyor?**

Yalnız iş akışı olayı üretilmişse bunu ödeme talebi olarak adlandırırız. Gerçek ödeme için yetkili finansal sistemle entegrasyon, başarısızlık ve mutabakat süreçleri gerekir. Demoda simülasyon varsa açıkça belirtilir.

**24. NIST onaylı ürün müsünüz?**

Standart bir algoritmayı uygulamak ürün sertifikası almak değildir. Hangi standardı, kütüphaneyi ve testleri kullandığımızı gösteririz. Resmî ürün/modül doğrulaması yoksa böyle bir statü iddia etmeyiz.

**25. Yasal elektronik imzanın yerini alabilir misiniz?**

Mevcut prototipin kriptografik imzası otomatik olarak 5070 kapsamındaki güvenli elektronik imza statüsüne sahip olmaz. Nitelikli sertifika ve ilgili hizmet sağlayıcı gereksinimleri ayrıca değerlendirilir. [K27]

**26. Kişisel veri silme talebini nasıl karşılıyorsunuz?**

Önerilen tasarımda kişisel veri içeriğini kontrollü depoda, ortak kaydı ise asgari kanıtla sınırlıyoruz. Hash, anahtar silme veya şifreleme otomatik hukuki anonimlik anlamına gelmez; saklama ve silme yükümlülükleri somut işleme göre değerlendirilir. [K28]

**27. 1.000 TPS'yi gerçekten gördünüz mü?**

Ham test sonucu yoksa cevap “Henüz bu ölçekte doğrulamadık; rapordaki değer hedef” olmalıdır. Sonuç varsa topoloji, donanım, iş yükü, başarı oranı ve p95 gecikmeyle birlikte verilir.

**28. Neden 100 düğüm hedeflediniz?**

Bu hedef için kurum sayısı, peer ve orderer rolleri ayrıştırılmalı. Gerçek pilot daha küçük olabilir. Ölçek hedefi, gerçek ihtiyaç ve test bütçesiyle gerekçelendirilmeli; sayı tek başına başarı göstergesi yapılmamalıdır.

**29. Proje yerli mi, Fabric'i kim geliştirdi?**

Uluslararası açık kaynak altyapılardan yararlanıyoruz. Yerel katkı, geliştirilen iş akışları, entegrasyonlar, işletim bilgisi ve veri/anahtar kontrolünün kurumlarda kalmasıyla somutlaşır. Bütün bileşenleri sıfırdan yazdığımızı iddia etmiyoruz.

**30. Mevcut sistemlere geçişiniz kesintisiz mi?**

Kademeli geçiş hedefliyoruz. Çift imza bunu destekleyen bir mekanizmadır; gerçek kesinti ve uyumluluk seviyesi entegrasyon testleriyle ölçülmelidir. Test edilmeden sıfır kesinti garantisi verilmez.

**31. İlk müşteriniz kim?**

Henüz sözleşme veya pilot anlaşması yoksa müşteri hipotezimizi belirtiriz. İlk aday, belge onayını birden fazla bağımsız kurumla yürüten süreç sahibidir. Görüşme ve pilot kabul kriterleriyle doğrulama planını paylaşırız.

**32. Açık kaynaksa nasıl sürdürülecek?**

Kurulum, entegrasyon, bakım ve destek için değer önerisi oluşturabiliriz. Ücretli kapsamı açık kaynak lisans haklarıyla karıştırmadan tanımlarız. Gelir öngörüsü gerçek maliyet ve müşteri görüşmeleriyle doğrulanmalıdır.

**33. Altı ayda hepsini bitirebilir misiniz?**

Tek iş akışında doğrulanmış prototip ile çok sektörlü üretim platformunu ayrı teslimler olarak yönetiriz. Önce entegrasyonun en riskli kısmını, sonra pilotu doğrularız. Süreyi gerçek kapasiteye ve kalan işlere göre güncelleriz.

**34. 2025 projesinden ne değişti?**

Önceki izlenebilirlik deneyimi kurumlar arası veri akışını anlamaya katkı sağlıyor. QUANTURA'nın bu yılki iddiası PQ geçiş, kimlik/yetki ve belge-denetim modülleri etrafında tanımlanmalı. Değişikliği kod ve çıktı karşılaştırmasıyla gösterebiliriz.

**35. En büyük teknik riskiniz nedir?**

Rapor kapsamına göre en önemli risk, bütün güven zincirinin dönüşümünü birkaç algoritmanın entegrasyonuyla tamamlanmış saymaktır. Bu nedenle hangi katmanın hangi güvenceyi sağladığını ve neyin henüz doğrulanmadığını açık tutuyoruz.

**36. Yarışmadan sonraki somut adım nedir?**

Çalışan akışın tekrar kurulabilmesini ve testlerinin tekrarlanmasını sağlamak; ardından bir kurumla dar pilot kapsamını ve kabul kriterlerini belirlemek. Üretime geçiş kararı pilot ve güvenlik değerlendirmesinin sonuçlarına dayanmalıdır.

## 13. Prova, ek slaytlar ve tamamlanacak kanıtlar

### 13.1 Ek slaytlar

Ana sunumda bütün teknik ayrıntılar bulunmamalı. Soru geldiğinde açılmak üzere şu ekler hazırlanabilir:

1. ML-DSA/SLH-DSA parametreleri ve gerçek kütüphane sürümleri.
2. Hibrit imzada hangi mesajın imzalandığı ve doğrulama politikası.
3. Gerçek Fabric topolojisi: kurum, peer, orderer, CA ve depolama.
4. ZK devresinin public/private input'ları ve ispatlanan ifade.
5. Tehdit modeli ve uçtan uca PQ kapsam matrisi.
6. Benchmark koşulları, ham sonuç özeti ve hedeflerle fark.
7. PQFabric ve diğer alternatiflerle özellik/katkı karşılaştırması.
8. Pilot maliyeti, gelir varsayımları ve bakım sahipliği.
9. Önceki rapordan değişen mimari kararlar ve gerekçeleri.
10. Kaynaklar ve takımın geliştirdiği bileşenler.

### 13.2 Önerilen hazırlık sırası

| Sıra | İş | Teslim çıktısı |
|---|---|---|
| 1 | Gerçek kod ve sistem durumunu dondurma | Build/commit, sürümler, çalışan özellik listesi |
| 2 | İddia düzeltmeleri | Yanlış RFC, sürüm, güvenlik ve metrik ifadeleri düzeltilmiş metin |
| 3 | Demo ve negatif test | Tek akış, bir başarılı ve bir reddedilen işlem |
| 4 | Ölçüm | Tekrarlanabilir koşullar ve gerçek sonuç tablosu |
| 5 | Üç kişilik anlatı | Zamanlanmış konuşmacı/slayt dağılımı |
| 6 | Çapraz sorgu provası | Her kişinin kendi bölümü dışından da cevap verdiği prova |
| 7 | Son kontrol | Kaynaklar, yedek video, yerel demo, görünür fontlar |

Finale birkaç gün kaldıysa ölçülmemiş yeni altyapı eklemek yerine mevcut çalışan sistemi güvenilir gösterime hazırlamak daha gerçekçi olabilir. Önerilen mimari değişikliklerin hangilerinin final öncesi yapılacağına ekip, kalan süre ve kod durumuna göre karar vermelidir.

### 13.3 Jüri provası için değerlendirme formu

| Ölçüt | Prova sırasında kontrol |
|---|---|
| Problem | İlk dakika içinde kullanıcı ve iş sorunu anlaşılıyor mu? |
| Özgünlük | Bir öncül çalışma kabul edilip farkı kanıtla açıklanıyor mu? |
| Teknoloji | Her ana seçimde alternatif ve bedel söyleniyor mu? |
| Demo | İş sonucu ve güvenlik kontrolü görünür mü? |
| Kanıt | Ölçülen sonuçlar hedeflerden ayrılıyor mu? |
| Uygulama | Pilot, müşteri ve kabul kriteri belirgin mi? |
| Sürdürülebilirlik | Bakım sahipliği ve maliyet girdileri var mı? |
| Ekip | Konuşmacılar birbirini tekrar etmeden geçiş yapıyor mu? |
| Süre | İçerik ayrılan süreden önce bitiyor mu? |
| Açıklık | Bilinmeyenler doğrudan ve kısa anlatılıyor mu? |

### 13.4 Son metni kesinleştirmek için eksik bilgiler

- Organizasyonun bildirdiği sunum ve soru-cevap süresi, son final şablonu/rubriği.
- Sunacak üç kişinin adı, gerçek geliştirme katkısı ve rahat anlattığı alan.
- Bugün çalışan Fabric sürümü, konsensüs, kriptografi kütüphanesi ve ZK sistemi.
- Güncel demo, kod sürümü, ölçüm sonuçları ve mevcut kurum görüşmeleri.

Bu bilgiler gelmeden teknik iddialar ve konuşmacı isimleri kesinleştirilmemiştir. Araştırma ve prova taslağı bu eksiklerden bağımsız olarak kullanılabilir.

## 14. Kaynaklar ve kullanım notları

**Yöntem:** Takımın sağladığı dört Markdown dosyası incelendi; teknik iddialar standart yayımlayıcılarının belgeleri, geliştiricilerin resmî dokümantasyonu ve birincil araştırma makaleleriyle karşılaştırıldı. Projenin planı ile dış kaynakların doğruladığı teknoloji özellikleri ayrıldı. Araştırma tüm pazarı kapsayan patent/özgünlük taraması veya ürün güvenlik denetimi değildir.

**Proje kaynakları:** METUChain Qore - Takım Açıklaması.md; metuchainqore-ödr.md; metuchainqore-özetsunumraporu.md; metuchainqore-sunumraporu.md. Puanlar kullanıcının bu konuşmada verdiği değerlerdir. Belgelerdeki ilerleme ve ortaklık anlatımları takım beyanı olarak değerlendirilmiştir.

| Kod | Birincil kaynak | Bu dosyada kullanım |
|---|---|---|
| K01 | [TEKNOFEST 2026 Blokzincir Teknik Şartnamesi][K01] | Aşama ağırlıkları, genel değerlendirme çerçevesi; sürüm V1.1, 20.02.2026 |
| K02 | [TEKNOFEST Blokzincir Yarışması sayfası][K02] | Güncel final tarih aralığı, 2025 derece listesi |
| K03 | [NIST FIPS 203: ML-KEM][K03] | Anahtar kapsülleme işlevi, standart ve güncelleme notları |
| K04 | [NIST FIPS 204: ML-DSA][K04] | Parametreler, Tablo 2'de anahtar/imza boyutları |
| K05 | [NIST FIPS 205: SLH-DSA][K05] | Hash temelli standart imza ailesi |
| K06 | [NIST IR 8105][K06] | PQC tehdidi ve geçiş gerekçesi |
| K07 | [NCSC: PQC migration timelines][K07] | Birleşik Krallık için 2028/2031/2035 hedefleri |
| K08 | [IETF RFC 8998][K08] | ShangMi/TLS kapsamı; yanlış proje atfının düzeltilmesi |
| K09 | [Fabric: Ordering Service][K09] | Raft, SmartBFT, v3.0 ve quorum sınırı |
| K10 | [Fabric: Private Data][K10] | Özel veri koleksiyonları ve hash temelli ortak kanıt |
| K11 | [Fabric: MSP][K11] | Kurumsal kimlik ve üyelik doğrulama |
| K12 | [Besu: QBFT][K12] | İzinli EVM ağı için konsensüs alternatifi |
| K13 | [Holcomb ve diğerleri: PQFabric, 2020][K13] | Hibrit imza/Fabric öncülü, özgünlük karşılaştırması |
| K14 | [Groth: Pairing-based Non-interactive Arguments, 2016][K14] | Groth16'nın dayanağı |
| K15 | [Gabizon ve diğerleri: PLONK][K15] | Evrensel güncellenebilir kurulum yaklaşımı |
| K16 | [Ben-Sasson ve diğerleri: STARK, 2018][K16] | Şeffaf/PQ ispat yönelimi |
| K17 | [NATO: Quantum Technologies Strategy özeti, 2024][K17] | Kuantuma dayanıklı geçiş hedefi; iddia edilen genel takvimin dayanak kontrolü |
| K18 | [IETF RFC 9794][K18] | PQ/klasik hibrit terminolojisi; bilgi amaçlı RFC |
| K19 | [QRL resmî dokümantasyonu][K19] | PQ blokzincir ve Zond ekosistemi |
| K20 | [W3C DID Core v1.0, 2022][K20] | DID veri modeli ve kimlik çözümleme |
| K21 | [W3C VC Data Model v2.0, 2025][K21] | Issuer-holder-verifier modeli |
| K22 | [Fabric: Endorsement Policies][K22] | İşlemi onaylayan kurum politikaları |
| K23 | [Fabric: Hardware Security Module][K23] | HSM entegrasyonu ve saklama kapsamı |
| K24 | [iden3/snarkjs resmî deposu][K24] | Devre/ispat araç zinciri |
| K25 | [IETF RFC 3161][K25] | Zaman damgası protokolü |
| K26 | [IETF RFC 4998: Evidence Record Syntax][K26] | Arşiv kanıtı ve yenileme |
| K27 | [BTK: Elektronik imza sık sorulan sorular][K27] | Güvenli elektronik imza ve nitelikli sertifika ayrımı |
| K28 | [KVKK: Silme, yok etme veya anonimleştirme yönetmeliği][K28] | Veri yaşam döngüsü gereksinimleri |
| K29 | [IPFS: Privacy and Encryption][K29] | İçerik şifrelemesi ve metaveri sınırları |
| K30 | [Open Quantum Safe: Security Policy][K30] | Prototip/üretim ayrımı ve uygulama değerlendirmesi |
| K31 | [TÜBİTAK 1507 programı][K31] | Başvuru sahibinin şirket/KOBİ koşulu |
| K32 | [Fabric: Transaction Flow][K32] | İşlem doğrulama ve commit akışı |

Kaynakların erişim tarihi 24.09.2026'dır. “latest” dokümantasyonu değişebilir; finalde kullanılan yazılım sürümüne karşılık gelen belgeler ve yapılandırma çıktıları ayrıca sabitlenmelidir. Resmî final yönergesi sonradan güncellendiyse sunum süresi ve biçiminde o yönerge esas alınmalıdır.

[K01]: https://cdn.teknofest.org/media/upload/userFormUpload/2026_BLOKZ%C4%B0NC%C4%B0R_YARI%C5%9EMASI_%C5%9EARTNAMES%C4%B0_TR.20_02_rBh8h.pdf
[K02]: https://teknofest.org/tr/yarismalar/blokzincir-yarismasi/
[K03]: https://csrc.nist.gov/pubs/fips/203/final
[K04]: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf
[K05]: https://csrc.nist.gov/pubs/fips/205/final
[K06]: https://csrc.nist.gov/pubs/ir/8105/final
[K07]: https://www.ncsc.gov.uk/guidance/pqc-migration-timelines
[K08]: https://www.rfc-editor.org/rfc/rfc8998.html
[K09]: https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html
[K10]: https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html
[K11]: https://hyperledger-fabric.readthedocs.io/en/latest/msp.html
[K12]: https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft
[K13]: https://arxiv.org/abs/2010.06571
[K14]: https://eprint.iacr.org/2016/260
[K15]: https://eprint.iacr.org/2019/953
[K16]: https://eprint.iacr.org/2018/046
[K17]: https://www.nato.int/en/about-us/official-texts-and-resources/official-texts/2024/01/16/summary-of-natos-quantum-technologies-strategy
[K18]: https://www.rfc-editor.org/rfc/rfc9794.html
[K19]: https://docs.theqrl.org/
[K20]: https://www.w3.org/TR/2022/REC-did-core-20220719/
[K21]: https://www.w3.org/TR/vc-data-model-2.0/
[K22]: https://hyperledger-fabric.readthedocs.io/en/latest/endorsement-policies.html
[K23]: https://hyperledger-fabric.readthedocs.io/en/latest/hsm.html
[K24]: https://github.com/iden3/snarkjs
[K25]: https://www.rfc-editor.org/rfc/rfc3161.html
[K26]: https://www.rfc-editor.org/rfc/rfc4998.html
[K27]: https://www.btk.gov.tr/en/frequently-asked-questions-about-e-signature
[K28]: https://www.kvkk.gov.tr/Icerik/5441/KISISEL-VERILERIN-SILINMESI-YOK-EDILMESI-VEYA-ANONIM-HALE-GETIRILMESI-HAKKINDA-YONETMELIK
[K29]: https://docs.ipfs.tech/concepts/privacy-and-encryption/
[K30]: https://openquantumsafe.org/liboqs/security.html
[K31]: https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1507-tubitak-kobi-ar-ge-baslangic-destek-programi
[K32]: https://hyperledger-fabric.readthedocs.io/en/latest/txflow.html
