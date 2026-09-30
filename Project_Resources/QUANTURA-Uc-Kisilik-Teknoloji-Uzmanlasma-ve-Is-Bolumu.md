# QUANTURA: Üç Kişilik Teknoloji Uzmanlaşma ve İş Bölümü Raporu

**METUChain Qore · 24 Eylül 2026 · Final sunumu ve teknik jüri hazırlığı**

Bu rapor, üç sunucunun teknoloji sorumluluklarını, öğrenmesi gereken kavramları, hazırlayacağı kanıtları ve jüri cevaplarını belirler. Üç kişinin isimleri bilinmediği için **Kişi 1, Kişi 2 ve Kişi 3** etiketleri kullanılmıştır. İsimler sonradan bu rollere atanabilir. Bu dağılım, önceki rapordaki geliştirme görevlerini veya takım üyeliğini değiştirmez; final hazırlığı için teknoloji sahipliği önerir.

Dayanak, takımın dört proje belgesi ve önceki kaynaklı final hazırlık araştırmasıdır. Bu dosya bağımsız okunabilecek biçimde düzenlenmiştir. Gerçek kod ve güncel test sonuçları paylaşılmadığı için “raporda yer alan teknoloji” ile “çalışan sistemde doğrulanmış teknoloji” ayrı tutulur. Alternatifleri öğrenmek, onları projeye ekleme kararı değildir.

## 1. İş bölümünün ana kararı

| Kişi | Uzmanlık alanı | Derinlemesine öğrenilecek teknolojiler | Jüride cevaplayacağı temel soru |
|---|---|---|---|
| **Kişi 1** | **Post-kuantum kriptografi ve anahtar güvenliği** | ML-DSA/Dilithium, SLH-DSA/SPHINCS+, ECDSA ile hibrit imza, ML-KEM/Kyber, anahtar yaşam döngüsü, Rust kripto modülü | “Hangi güvenceyi, hangi varsayımla sağlıyorsunuz?” |
| **Kişi 2** | **Dağıtık defter, konsensüs ve iş akışları** | Hyperledger Fabric, MSP/CA, endorsement, Raft/SmartBFT/PBFT ayrımı, DTN yaklaşımı, Go chaincode, AUDIT/Merkle entegrasyonu, Docker Compose | “Kurumlar aynı işlem üzerinde nasıl uzlaşıyor?” |
| **Kişi 3** | **ZK, dijital kimlik ve uygulama entegrasyonu** | Groth16/PLONK, Circom/snarkjs, DID/VC, QUANTURA-ID, IPFS, REST/gRPC/OpenAPI, erişim ve demo akışı | “Kim hangi veriyi görmeden, hangi yetkiyle işlem yapıyor?” |

**İş yükü ilkesi:** Her kişi kendi çekirdek alanını derinlemesine çalışır; bağlantılı araçlarda uygulamayı açıklayacak kadar bilgi edinir. Kişi 3'ün araç listesi daha uzun görünse de API ve depolama için protokol tasarımcısı düzeyinde uzmanlık beklenmez. Ana derinliği ZK ve kimliktir. Kişi 1 için çekirdek kriptografi, Kişi 2 için işlem kesinleşmesi ve kurum politikalarıdır.

Her kişinin ulaşacağı yeterlilik: teknolojiyi açıklamak, seçim gerekçesini savunmak, en az bir alternatifi karşılaştırmak, kendi uygulamasını kanıtla göstermek ve sınırını doğru söylemek. Birkaç çalışma oturumu, bu alanlarda kapsamlı akademik uzmanlık kazanıldığı anlamına gelmez.

### 1.1 Teknoloji ve modül sahipliği

**Ana sorumlu**, ilgili soruya ilk cevabı verir ve kanıtı hazırlar. **Destek sorumlusu**, iki katman arasındaki ilişkiyi denetler ve gerekirse cevabı tamamlar.

| Konu | Ana sorumlu | Destek | Sorumluluk sınırı |
|---|---|---|---|
| Kuantum tehdidi, Shor/Grover, PQC | Kişi 1 | Kişi 2 | Tehdit ve güvenlik iddiası |
| ML-DSA, SLH-DSA, hibrit imza | Kişi 1 | Kişi 2 | İmza profili ve doğrulama politikası |
| ML-KEM, içerik anahtarı, AEAD | Kişi 1 | Kişi 3 | Kriptografik koruma; depolama akışı Kişi 3 |
| Rust ve kripto kütüphanesi | Kişi 1 | Kişi 2 | API, sürüm, test ve hizmet sınırı |
| HSM/KMS, anahtar yenileme/iptal | Kişi 1 | Kişi 3 | Kriptografik anahtar ile uygulama yetkisini ilişkilendirme |
| Fabric, peer, orderer, ledger | Kişi 2 | Kişi 1 | Ağ ve ortak durum |
| MSP/CA/TLS/BCCSP entegrasyonu | Kişi 2 | Kişi 1 | Fabric katmanına entegrasyon; algoritma değerlendirmesi Kişi 1 |
| Konsensüs ve kesintili bağlantı | Kişi 2 | Kişi 3 | Kesinleşme, kuyruk, yeniden deneme |
| Go chaincode ve EVM alternatifi | Kişi 2 | Kişi 3 | İş kuralları ve kontrat yürütme |
| QUANTURA-SIGN | Kişi 2 | Kişi 1 | Sıralı onay ve durum geçişi Kişi 2; imza güvenliği Kişi 1 |
| QUANTURA-AUDIT ve Merkle kayıtları | Kişi 2 | Kişi 1 | Olay şeması ve zincir bağı; kriptografik inceleme Kişi 1 |
| RFC 3161 ve uzun süreli kanıt | Kişi 1 | Kişi 2 | Zaman kaynağı, kanıt yenileme ve kayıt ilişkisi |
| ZK, Groth16/PLONK, Circom/snarkjs | Kişi 3 | Kişi 1 | Devre, ispat, mahremiyet ve PQ sınırı |
| DID/VC ve QUANTURA-ID | Kişi 3 | Kişi 1 | Kimlik bilgisi, issuer güveni, iptal |
| IPFS, CID, pinning, depolama | Kişi 3 | Kişi 2 | İçerik erişimi ve süreklilik |
| REST/gRPC/OpenAPI ve arayüz | Kişi 3 | Kişi 2 | İstek, sonuç ve kullanıcıya gösterilen durum |
| Docker Compose ve demo ortamı | Kişi 2 | Kişi 3 | Ortamın kurulması ve yeniden başlatılması |
| İmza/anahtar benchmark'ı | Kişi 1 | Kişi 2 | Kriptografik mikro ölçümler |
| TPS, commit gecikmesi, düğüm testleri | Kişi 2 | Kişi 3 | Ağ ve işlem ölçümleri |
| ZK süresi ve uçtan uca demo | Kişi 3 | Kişi 2 | Kullanıcının gördüğü tamamlanma süresi |

### 1.2 Bütün ekibin aynı dili kullanacağı düzeltmeler

- **ML-DSA ve eski Dilithium uygulamaları aynı kabul edilmez.** Çalışan kütüphanenin profili gösterilir. [K04]
- **ML-KEM anahtar kapsülleme içindir.** İçerik şifrelemesi ayrı belirtilir. [K03]
- **RFC 8998 hibrit PQ imza standardı değildir.** Terminoloji için RFC 9794 kullanılabilir; uygulama uyumluluğu ayrıca kanıtlanır. [K08] [K18]
- **Fabric 3.0 ile gelen SmartBFT desteği**, rapordaki Fabric 2.x ifadesinden ayrılır. Gerçek yapılandırma esas alınır. [K09]
- **Groth16 ve yaygın KZG tabanlı PLONK PQ güvenliği sağlamaz.** Bunların kullanıldığı bir sistemin tümüne PQ etiketi konulmaz. [K14] [K15]
- **1.000 TPS, 500 ms ve 100 düğüm**, ham sonuç yoksa hedef olarak anlatılır.
- **PQFabric bir teknik öncüldür.** Özgünlük, bu çalışmadan ayrılan gerçek katkılarla savunulur. [K13]

## 2. Kişi 1: Post-kuantum kriptografi ve anahtar güvenliği

### 2.1 Görevin tanımı

Bu kişi, projenin güvenlik iddialarının sahibidir. İmzanın, şifrelemenin, anahtarların ve zaman kanıtının ne sağladığını açıklar. Bir algoritmanın adıyla ürünün uçtan uca güvenliğinin aynı şey olmadığını bilir. Kişi 2'nin ağ kimliğiyle ve Kişi 3'ün credential/depolama tasarımıyla kriptografi katmanının doğru bağlanmasını kontrol eder.

**Öncelik A:** İmza/şifreleme ayrımı, ML-DSA, hibrit doğrulama, ML-KEM ve anahtar yaşam döngüsü.

**Öncelik B:** SLH-DSA çeşitliliği, kripto çevikliği, Rust arayüzü, zaman damgası ve HSM seçenekleri.

### 2.2 Öğrenme notları

**İmza, hash ve şifreleme:** Hash içerikten özet üretir. Dijital imza, belirli mesajın belirli anahtarla onaylandığını doğrulamaya yardım eder. Şifreleme, anahtarı olmayanın içeriği öğrenmesini zorlaştırır. İmzalı fakat açık bir belge gizli değildir; şifreli bir belge de tek başına hangi kurumsal yetkiyle onaylandığını göstermez. QUANTURA bu ihtiyaçları ayrı bileşenlerle karşılamalıdır.

**Kuantum tehdidi:** Shor, yeterli kuantum kapasitesinde RSA ve eliptik eğri temelli güvenlik varsayımlarını etkiler. Grover, uygun arama problemlerine farklı türde avantaj verir. “Bütün kriptografi aynı anda kırılır” açıklaması yanlıştır. Gizli içeriğin gelecekte açılması ile gelecekte sahte imza üretilebilmesi ayrı risklerdir. [K06]

**ML-DSA:** Kafes temelli standart imza ailesidir. Öğrenilecek işlevler anahtar üretme, imzalama ve doğrulamadır. ML-DSA-65 için standart açık anahtar 1.952, özel anahtar kodlaması 4.032, imza 3.309 bayttır. Bu değerler çalışılan parametreyi doğrulamak için kullanılır; hız garantisi değildir. “Kategori 3”ü tek bir evrensel kuantum bit eşitliğiyle açıklamamak gerekir. [K04]

**SLH-DSA:** SPHINCS+ kökenli, durum tutmayan hash temelli imza ailesidir. ML-DSA'dan farklı güvenlik varsayımıyla çeşitlilik sağlayabilir. Tam parametre adı, hash ailesi ve boyut/hız tercihi açıklanmalıdır. Projedeki rolü henüz belirsizse bütün işlemlerde kullanıldığı varsayılmaz. [K05]

**Hibrit imza:** QUANTURA için savunulabilir tasarımda iki imza aynı kanonik mesaja ve aynı kimlik bağlamına bağlanır; kabul politikası ikisinin de geçerli olmasını ister. Mesajın bayt gösterimi, algoritma tanımları ve anahtar kimlikleri net olmalıdır. Bir imza eksik olduğunda diğerini yeterli sayan geri dönüş, beklenen güvenceyi değiştirebilir. Bu politika, projenin doğrulayıcısında test edilmesi gereken tasarım koşuludur. [K18]

**ML-KEM ve içerik koruma:** KEM ile ortak sır kurulur; uygun KDF ve anahtar zarfı tasarımıyla içerik anahtarı korunur. Dosya için AES-GCM gibi doğrulamalı şifreleme gerekir. AEAD doğrulama etiketi, nonce kullanım kuralları ve işlem bağlamı bütün akışın parçasıdır. KEM'nin imza anahtarıyla veya kullanıcı giriş parolasıyla karıştırılmaması gerekir. [K03] [K41]

**Anahtar yaşam döngüsü:** Anahtarın üretilmesi, yetkili kimliğe bağlanması, korunması, kullanılması, yenilenmesi, iptal edilmesi ve geçmiş belgelerde doğrulanması ayrı adımlardır. Saldırgan kendi PQ anahtarını geçerli kimliğe yazdırabiliyorsa güçlü imza algoritması yanlış kimlik bağını düzeltmez. Bu nedenle anahtar kaydı ve değiştirilmesi de güven modeline dahildir.

**Rust ve uygulama güvenliği:** Ownership/borrowing bellek güvenliğine yardımcı olur. Ancak yanlış algoritma kullanımı, zayıf rastgelelik, yan kanal, FFI ve iş mantığı hataları ayrı konulardır. Sıfırdan kriptografik primitive yazmak final hazırlığının gereği değildir. Kullanılan kütüphanenin sürümünü, standart profilini, testlerini ve bilinen sınırlılıklarını incelemek daha doğrudan bir görevdir. [K30] [K37]

**Zaman ve uzun süreli kanıt:** Sistem saati ile güvenilir zaman damgası aynı şey değildir. RFC 3161 bir zaman damgası protokolünü ele alır; uzun süreli doğrulama için sertifika/iptal bilgisi, zaman kanıtı ve gerektiğinde kanıt yenileme düşünülmelidir. Belgede yer alan tarihin tek başına imza tarihini ispatladığı söylenmez. [K25] [K26]

### 2.3 Seçim ve alternatifleri savunma

| Seçim | Savunulabilecek gerekçe | Karşılaştırılacak alternatif | Kabul edilen bedel |
|---|---|---|---|
| ML-DSA | Standart profil ve uygulanabilir yazılım entegrasyonu | Farklı ML-DSA kategorileri, diğer PQ imzalar | Boyut, cihaz yükü ve entegrasyon |
| SLH-DSA | Farklı varsayımla çeşitlendirme | Yalnız ML-DSA kullanımı | İmza boyutu ve seçilen profile bağlı süre |
| ECDSA + ML-DSA | Eski doğrulayıcılarla geçiş ve algoritma çeşitliliği | Yalnız PQ imza | Çift doğrulama, mesaj/anahtar bağlama karmaşıklığı |
| ML-KEM + AEAD | Anahtar kurma ile içerik korumayı ayrı yönetme | Kurumun mevcut KMS/anahtar dağıtımı | Alıcı, zarf ve anahtar erişimi yönetimi |
| Rust modülü | Ekip yetkinliği ve kontrollü sistem arayüzü | Bakımı yapılan Go/C kütüphanesi veya hizmet | Bağlama/FFI, dağıtım ve bakım |
| HSM/KMS | Anahtar erişim kontrolü ve operasyonel yönetim | Yazılımda korunan anahtar | Ürün maliyeti ve PQ destek uyumluluğu |

Bu tablo bir öneri çerçevesidir. “Şu algoritma her cihazda daha hızlı” gibi sonuçlar yerel ölçüm olmadan eklenmemelidir.

### 2.4 İş paketleri ve teslimler

| Görev | Yapılacak iş | Hazırlanacak çıktı | Tamamlanma ölçütü |
|---|---|---|---|
| **A1** | Kriptografi envanteri | Algoritma, parametre, kütüphane, sürüm, kullanım yeri tablosu | Her “kullanıyoruz” iddiasının kod/yapılandırma karşılığı var |
| **A2** | İmzalanan mesajı açıklama | Alanları ve kanonik bayt gösterimini açıklayan örnek | Aynı mesaj iki modülde aynı şekilde yeniden üretilebiliyor |
| **A3** | Hibrit doğrulama incelemesi | Doğru, değiştirilmiş, eksik imzalı ve yanlış anahtarlı örnek sonuçları | Geçerli/geçersiz durumlar gerekçesiyle ayrılıyor |
| **A4** | Anahtar yaşam döngüsü | Üretme, kayıt, rotasyon, iptal, eski belge doğrulama akışı | Kaybolan ve değişen anahtar için cevap var |
| **A5** | Mikro ölçüm | İmza/doğrulama süresi, örnek sayısı, ortam, mesaj boyutu | Sonuçlar hedef ve literatürden ayrı |
| **A6** | Güvenlik sınırı | Belge, TLS, CA, orderer ve ZK kapsam tablosu | PQ olmayan yol açıkça etiketlenmiş |

Kod erişimi yoksa A2–A6 tasarım ve test planı olarak hazırlanır; sonuç varmış gibi işaretlenmez. Sentetik verili, yetkili geliştirme ortamı yeterlidir.

### 2.5 Kişi 1 için 15 jüri sorusu

**A-S01. Kuantum tehdidine bugün neden hazırlanıyorsunuz?**

Cevap: Veri gizlilik ömrü ve kurumsal geçiş süresi uzun olabilir; tehdit gerçekleşmeden hazırlık gerekir. Kesin bir “kırılma tarihi” vermiyoruz. Derinleşirse imza sahteciliği ile kaydedilmiş şifreli içeriğin gelecekte açılmasını ayrı anlat. Gösterilecek kanıt: tehdit modeli ve geçiş kapsamı.

**A-S02. Neden ML-DSA seçtiniz?**

Cevap: Standartlaştırılmış bir PQ imza ailesi olması, açık parametre setleri ve uygulama değerlendirmesine uygunluğu seçim için gerekçedir. Bizim cihazımızdaki maliyeti ayrıca ölçmeliyiz. Derinleşirse kullanılan profil ve kütüphane sürümünü göster. [K04]

**A-S03. Neden özellikle ML-DSA-65?**

Cevap: Rapordaki kategori 3 hedefiyle ilişkilendirilebilir; ancak gerçek seçimi güvenlik gereksinimi ve kaynak bütçesiyle doğrulamalıyız. “Savunma olduğu için en büyük parametre” tek başına gerekçe değildir. Kanıt: gereksinim ve boyut/süre tablosu.

**A-S04. Dilithium3 ile ML-DSA-65 birebir aynı mı?**

Cevap: İlişkilidirler fakat eski uygulamanın son FIPS davranışını karşıladığı otomatik kabul edilmez. Algoritma tanımı, kodlama ve test uyumluluğunu kontrol ediyoruz. Derinleşirse paketin desteklediği tam isim ve test vektörlerini aç. [K04]

**A-S05. SLH-DSA'yı neden ekliyorsunuz?**

Cevap: Farklı güvenlik varsayımıyla çeşitlilik için değerlendiriyoruz. Her işlemde zorunlu olup olmadığı maliyet ve kullanım alanına bağlı. Kanıt: gerçek parametre ve hangi işlemlerde kullanıldığı. [K05]

**A-S06. İki imza varsa biri bozukken işlem geçer mi?**

Cevap: Hedef hibrit politikamız ikisinin de doğru mesaj ve yetkili kimlik için geçmesini istemeli. Aksi kuralın güvencesi farklı olur. Kanıt: bir bileşeni eksik bırakılmış testin reddi. Bu cevap gerçek doğrulayıcıyla doğrulanmalıdır.

**A-S07. Eski sistem sadece ECDSA'yı görüyorsa PQ oldu mu?**

Cevap: Hayır. Eski doğrulayıcı yalnız klasik güvencesini kullanır. PQ doğrulayıcının koruma kapsamını eski istemciye otomatik taşımıyoruz. Kanıt: istemci türlerine göre doğrulama matrisi.

**A-S08. Kyber belgenin tamamını mı şifreliyor?**

Cevap: ML-KEM ortak sır kurar. Dosya koruması simetrik doğrulamalı şifreleme ve anahtar zarfıyla tamamlanır. Kanıt: gizli anahtarları göstermeyen veri/anahtar akışı. [K03] [K41]

**A-S09. Anahtar çalınırsa algoritma korur mu?**

Cevap: Geçerli özel anahtarı kullanan aktöre karşı algoritma tek başına çözüm değildir. İptal, yenileme, yetki sınırları ve gerektiğinde ek onay gerekir. Kanıt: anahtar iptali sonrası yeni işlemin durumu.

**A-S10. HSM kullanmak otomatik PQ güvenliği sağlar mı?**

Cevap: Hayır. Donanım ve yazılımın seçtiğimiz algoritma/parametreyi desteklemesi gerekir. Anahtarın dışarı çıkarılmaması ile ağın bütün kriptografik yollarının PQ olması ayrı konulardır. Kanıt: ürün/sürüm destek bilgisi varsa gösterilir. [K23]

**A-S11. NIST standardını kullanınca ürün sertifikalı mı oluyor?**

Cevap: Hayır. Standart algoritma uygulaması, test vektörü doğrulaması ve resmî ürün/modül doğrulaması farklıdır. Yalnız elde edilen doğrulama statüsü söylenir.

**A-S12. Rust kullanmanız güvenli olduğunuzu kanıtlar mı?**

Cevap: Bellek güvenliğine katkı sağlar; algoritma, protokol ve anahtar yönetimini otomatik doğrulamaz. Kanıt: kütüphane sürümü, arayüz ve uygulama testleri. [K37]

**A-S13. Bir imzanın yirmi yıl sonra geçerli olduğunu nasıl anlarsınız?**

Cevap: Algoritmanın yanında zaman kanıtı, doğrulama malzemesi, anahtar/iptal geçmişi ve gerektiğinde kanıt yenileme gerekir. “Zincire yazıldı” tek başına yeterli cevap değildir. [K25] [K26]

**A-S14. Sistemin tamamı PQ mi?**

Cevap: Gerçekte dönüştürülen yolları sıralarız. Belge imzası PQ olsa bile CA, TLS, konsensüs kimliği veya ZK klasik kalabilir. Kanıt: A6 kapsam tablosu; ardından Kişi 2 ve 3 gerekli ayrıntıyı tamamlar.

**A-S15. Kuantuma dayanıklılığı deneyle nasıl kanıtladınız?**

Cevap: Büyük kuantum saldırısını çalıştırarak evrensel güvenlik kanıtlamıyoruz. Standartların analizine dayanıp uygulama doğruluğu ve entegrasyonu test ediyoruz. Kanıt: standart eşlemesi, testler ve bağımsız inceleme durumu.

### 2.6 Çalışma sırası ve yeterlilik

1. FIPS 203, 204, 205'in amaç ve parametrelerini karşılaştır: “hangi problem, hangi çıktı?” tablosu çıkar. [K03] [K04] [K05]
2. Hibrit terminolojiyi oku; kendi sisteminin kabul kuralını yaz. [K18]
3. Koddaki kütüphane/sürüm bilgisini çıkar; A1'i tamamla.
4. A2–A5 için mevcut uygulama sonuçlarını topla veya eksikliği test planı olarak kaydet.
5. Kişi 2 ile Fabric anahtar bağını, Kişi 3 ile credential ve içerik anahtarı akışını kontrol et.
6. A-S01–A-S15 sorularını önce 30 saniyede, sonra takip sorusuyla cevapla.

**Hazır olma ölçütü:** İmza ve gizlilik farkını örnekle anlatabilmek; yanlış hibrit kabul kuralını fark edebilmek; kullanılan algoritma/sürümü bulabilmek; anahtar kaybına cevap verebilmek ve eldeki kanıtın sınırını söyleyebilmek.

## 3. Kişi 2: Fabric, konsensüs ve iş akışları

### 3.1 Görevin tanımı

Bu kişi, işlemin ağda izlediği yolun ve kurumların ortak kayda hangi koşullarda güvendiğinin sahibidir. QUANTURA-SIGN'ın iş kurallarını ve QUANTURA-AUDIT'in zincirle bağını açıklar. Demo ortamını yeniden kurabilmeli, düğüm rolünü gösterebilmeli ve performans sonucunun hangi koşullarda üretildiğini söyleyebilmelidir.

**Öncelik A:** Fabric işlem akışı, endorsement, chaincode, valid commit, gerçek konsensüs ve ağ topolojisi.

**Öncelik B:** Kesinti/yeniden deneme, Merkle toplulaştırma, Docker kurulumu, ölçek testleri ve EVM alternatifi.

### 3.2 Öğrenme notları

**İzinli DLT gerekçesi:** Birbirinden bağımsız kurumların aynı işlem durumunu ortak politikayla doğrulaması hedeflenir. Bütün kayıtları tek kurumun yönetmesi kabul ediliyorsa merkezi veri tabanı ve imzalı kayıt daha basit olabilir. DLT seçiminin gerekçesi, ayrı idari kontrol ve ortak onay ihtiyacına bağlanmalıdır. “Kuantum için blokzincir şart” denmez.

**Fabric rolleri:** Client işlem ister; peer iş mantığını çalıştırabilir, doğrular ve defteri tutar; orderer işlemleri sıralayıp bloklar oluşturur. CA ve MSP kimlik/üyelik altyapısının parçalarıdır. Kurumun Tier-1/2/3 yetki seviyesi ile bu teknik roller ayrı eksenlerdir. Bir alt yüklenicinin kullanıcı olması, mutlaka orderer işletmesi anlamına gelmez. [K09] [K11]

**İşlem yaşam döngüsü:** İstek hazırlanır, gerekli peer'larda simüle edilip onaylanır, sıralamaya gönderilir, blok içindeki işlem tekrar doğrulanır ve geçerliyse dünya durumu güncellenir. HTTP cevabı veya proposal başarısı nihai sonuç değildir. Arayüzün geçerli commit sonucunu takip etmesi gerekir. [K32]

**MVCC ve çakışma:** Simülasyonda okunan veri sürümü, işlem kesinleşmeden değişmişse işlem geçersiz olabilir. İki kişi aynı belge sürümünü eşzamanlı onaylıyor veya değiştiriyorsa uygulama bu durumu yönetmelidir. Blokta bir işlem bulunması, uygulama durumunu başarıyla değiştirdiği anlamına gelmez. [K33]

**Endorsement ile iş onayı:** Endorsement, hangi kurum peer'larının işlem sonucunu onaylaması gerektiğini belirler. Hukuk biriminin bir belgeyi kabul etmesi ise kullanıcı/rol tabanlı iş olayıdır. “İki peer imzası var” diyerek iki gerçek kişinin belgeyi okuyup onayladığı sonucu çıkarılamaz. Chaincode bu iş olayını ve kimliğini ayrıca doğrulamalıdır. [K22]

**SIGN durum makinesi:** Örnek tasarımda belge hazırlanmış, onay bekliyor, onaylandı, reddedildi veya iptal edildi durumlarında olabilir. Her geçişin yetkili rolü, belge sürümü, önceki durumu ve tekrar işleme kuralı belirlenir. Belgenin yeni sürümü önceki sürüme ait imzaları sessizce devralmamalıdır. Bu akış QUANTURA için doğrulanması gereken öneridir.

**Chaincode'un belirlenimliliği:** Aynı işlem için doğrulayıcıların tutarlı sonuca ulaşması gerekir. Güncel saat veya dış servisin değişebilen cevabına kontrolsüz bağımlılık kurmak sonuçların ayrışmasına yol açabilir. Rust kripto hizmeti kullanılıyorsa güven sınırı ve sonucun diğer peer'lar tarafından nasıl doğrulandığı açıklanmalıdır. “Harici servis true döndürdü” tek başına ortak güvence değildir. [K40]

**Konsensüs:** Raft çökme hataları modelinde; SmartBFT kötü niyetli/ele geçirilmiş katılımcılar modelinde değerlendirilir. Fabric'in resmî SmartBFT desteği v3.0 ile başlamıştır. PBFT bir protokol ailesiyle ilgili temel referanstır; mevcut ağın çalıştırdığı yazılımın adı ve sürümü ayrı belirtilir. [K09]

**Quorum örneği:** Tipik BFT modelinde n ≥ 3f + 1 koşulu altında 4 katılımcı, en fazla 1 Bizans hata için yapılandırılabilir. Bu, dört düğümden ikisi erişilemezken de kesinleşme devam eder demek değildir. Hesap, toplam kullanıcı veya peer sayısına uygulanmaz. Ağ ve kriptografi varsayımları ayrıca geçerlidir.

**DTN ve kuyruk:** Kesintide yerel isteği saklamak ile ağ çapında kesinleştirmek farklı işlemlerdir. Önerilen durumlar bekliyor, gönderildi, kesinleşti ve reddedildi şeklindedir. Yeniden bağlantıda güncel yetki, belge sürümü, tekrar istek ve çakışma kontrol edilmelidir. Kuyruk, gerekli quorum yerine geçmez.

**AUDIT ve Merkle:** Olaylar bir ağaçta gruplanıp kökü kayda bağlanabilir. Dahil olma kanıtı, bir olayın o grupta bulunduğunu gösterir. Olayın gerçekliğini, bütün olayların kaydedildiğini veya kayıt zamanını tek başına ispatlamaz. Yaprak formatı, sıra, batch sınırı, kök imzası ve kanıtların saklanması açıklanmalıdır.

**Docker Compose:** Servis, ağ ve veri birimlerini ortak yapılandırmayla başlatmaya yardımcı olur. Aynı dizüstünde birçok container çalıştırmak bağımsız veri merkezleri veya fiziksel hata alanları yaratmaz. Demo kurulumu ile üretim dağıtımı ayrı anlatılır. [K39]

### 3.3 Alternatif karşılaştırmaları

| Karar | Tercih gerekçesi | Alternatif ve ne zaman uygun? | Gösterilecek dayanak |
|---|---|---|---|
| Fabric | Kurum üyeliği, ortak işlem ve paylaşım politikaları | Merkezi DB: tek işletmeci kabul ediliyorsa | Kurum güven modeli |
| Fabric / Besu | İlkinde kurumsal politika, ikincide EVM uyumu öne çıkabilir | Solidity/EVM zorunluluğu varsa Besu incelenir | Gerçek ürün gereksinimi. [K12] |
| Raft / SmartBFT | Beklenen hata tipine göre seçim | Kötü niyetli orderer tehdit kapsamındaysa BFT değerlendirilir | Tehdit modeli ve gerçek yapılandırma |
| Kanal / private data collection | Paylaşım sınırını farklı düzeylerde tanımlama | Her küçük alt gruba ayrı kanal açmak işletim yükü yaratabilir | Kurumlar arası veri görünürlüğü. [K10] |
| Go chaincode | Mevcut Fabric araçları ve takımın uygulamasıyla uyum | Başka dil/EVM ancak somut gereksinim varsa | Kontrat akışı ve bakım yetkinliği |
| Yerel kuyruk / her an çevrim içi işlem | Kesinti durumunda kullanıcı işinin kaybolmaması | Kesinleşme gerektiren kritik işlem çevrim içi bekletilebilir | İşe özgü risk ve durum modeli |

### 3.4 İş paketleri ve teslimler

| Görev | Yapılacak iş | Hazırlanacak çıktı | Tamamlanma ölçütü |
|---|---|---|---|
| **B1** | Gerçek ağ envanteri | Kurum, peer, orderer, CA, sürüm, konsensüs tablosu | “Kaç node?” sorusunun rollere göre yanıtı var |
| **B2** | Tek işlemi izleme | İstekten commit'e kadar işlem kimliği ve sonuç zinciri | Geçerli/geçersiz sonuç ayırt ediliyor |
| **B3** | SIGN iş akışı | Rol, durum geçişi, sürüm ve tekrar isteği tablosu | Yetkisiz geçiş reddi gösterilebiliyor |
| **B4** | AUDIT/Merkle incelemesi | Örnek olay, kök, kanıt ve doğrulama açıklaması | Denetim güvencesi ve kapsam dışı durum açıklanıyor |
| **B5** | Kesinti incelemesi | Yetkili test ortamında kesinti/yeniden bağlanma sonuçları | Yanlış kesinleşme gösterilmiyor |
| **B6** | Performans ve yeniden kurulum | Ortam, workload, valid TPS, p95 gecikme, kurulum notu | Başka ekip üyesi aynı senaryoyu kurup sonucu izleyebiliyor |

Konsensüs kodunu sırf sunum için değiştirmek veya yeni DTN protokolü geliştirmek bu görevlerin önkoşulu değildir. Önce mevcut implementasyonun doğru açıklaması ve kanıtı hazırlanır.

### 3.5 Kişi 2 için 15 jüri sorusu

**B-S01. Neden blokzincir; veri tabanı yetmez mi?**

Cevap: Tek işletmecinin kontrolü kabul ediliyorsa yetebilir. DLT gerekçemiz, ayrı kurumların işlem durumunu ortak onayla yönetmesidir. Kanıt: hangi kurumun neyi tek başına değiştiremediğini gösteren politika.

**B-S02. Neden Hyperledger Fabric?**

Cevap: Kurumsal kimlik, işlem onayı ve veri paylaşımını ifade edebilen altyapısı pilot modelimize uygundur. Bunun karşılığında daha karmaşık işletim kabul ediyoruz. Kanıt: MSP, endorsement ve veri paylaşımı yapılandırması. [K10] [K11] [K22]

**B-S03. Neden Besu/Solidity kullanmadınız?**

Cevap: EVM uyumu zorunluysa güçlü alternatiftir. İlk senaryodaki kurumsal iş akışı gereksinimini ve mevcut ekip uygulamasını temel alarak seçim yapıyoruz. Kanıt: alternatif karar tablosu; kanıtlanmamış “daha güvenli/hızlı” iddiası kullanılmaz. [K12]

**B-S04. Ağınızda gerçekten hangi konsensüs çalışıyor?**

Cevap: Sürüm ve çalışan yapılandırmayı göstererek yanıtlarız. Raporda PBFT yazması, bunun implementasyonda bulunduğu anlamına gelmez. Özel entegrasyon varsa fark ve test kapsamı açıklanır. [K09]

**B-S05. Orderer ile peer aynı mı?**

Cevap: Rolleri farklıdır. Peer iş mantığını çalıştırıp doğrulama yapabilir; orderer sıralama hizmetindedir. Ağ sayısını bu rollere göre ayrı veririz. Kanıt: B1 topoloji tablosu.

**B-S06. Bütün orderer'lar aynı kuruma aitse dağıtıklık ne sağlar?**

Cevap: Tek idari kontrolün getirdiği güven yoğunlaşmasını kabul ederiz. Çok kurumlu işletim hedefleniyorsa düğüm sahipliği ve yönetim yetkileri buna göre tasarlanmalıdır. Farklı container sayısı bağımsız kurum sayısı değildir.

**B-S07. Kullanıcı onayı ile endorsement aynı şey mi?**

Cevap: Hayır. Peer onayı işlem yürütme sonucuyla, kullanıcı onayı ise iş akışındaki yetkili kişinin kararıyla ilgilidir. Chaincode ikincisinin kimlik, rol ve sürüm bağını ayrıca kontrol etmelidir. Kanıt: onay olayının veri şeması.

**B-S08. API başarılı döndü; işlem kesinleşti mi?**

Cevap: Dönüşün neyi ifade ettiğine bağlıdır. Geçerli commit sonucu izlenmeden yalnız isteğin kabulünü kesinleşme saymayız. Kanıt: uygulama yanıtı ve commit olayının eşlemesi. [K32]

**B-S09. İşlem neden blokta olduğu hâlde geçersiz olabilir?**

Cevap: Sıralanan işlem doğrulamada politika veya veri sürümü kontrolünden kalabilir. Uygulama durumu yalnız geçerli işlemlerle güncellenir. Kanıt: eşzamanlı değişiklik örneğinde MVCC sonucu. [K33]

**B-S10. Ağ bağlantısı tamamen kesilirse ne olur?**

Cevap: Yerel işlem bekletilebilir; gerekli quorum yoksa küresel kesinleşme verilmez. Bağlantı geldiğinde güncel koşullarla yeniden doğrulama yapılır. Kanıt: B5 testi ve arayüz durumları.

**B-S11. Yüzde 33 hata toleransı tam olarak ne demek?**

Cevap: İlgili BFT katılımcı kümesi ve protokol varsayımları için bir sınırdır. Örneğin 4 katılımcılı modelde 1 hata hedeflenebilir; bütün sistem bileşenlerinin üçte biri bozulunca her koşulda çalışır anlamına gelmez.

**B-S12. 100 düğüm ve 1.000 TPS kanıtınız nerede?**

Cevap: Ölçüm yapılmadıysa hedef olarak belirtiriz. Yapıldıysa peer/orderer ayrımı, donanım, ağ, işlem tipi ve valid commit sayısını sunarız. Kanıt: ham sonuç ve B6 yapılandırması.

**B-S13. Merkle kökü bütün logların doğru olduğunu kanıtlar mı?**

Cevap: Belirli yaprağın taahhüt edilen gruba dahil olduğunu kanıtlamaya yarar. Gerçek dünyada doğru olup olmadığını veya hiçbir olayın dışarıda bırakılmadığını tek başına göstermez. Kanıt: bir olayın dahil olma doğrulaması.

**B-S14. Fabric'e bir PQ imza doğrulaması eklemek yeterli mi?**

Cevap: Belge imzasını doğrulamak faydalı bir katmandır. Ağın kimliği, sertifikaları ve ordering mesajları klasik kalıyorsa uçtan uca PQ dönüşüm tamamlanmış olmaz. Kanıt: A6 ve B1'in ortak kapsam matrisi.

**B-S15. PQFabric ile aranızdaki fark nedir?**

Cevap: PQFabric'i hibrit Fabric çalışması olarak tanıyoruz. QUANTURA'nın katkısını geliştirdiği iş akışları, yetki entegrasyonu ve ölçülen çıktılarla karşılaştırırız. “İlk biz yaptık” iddiası yerine somut farkları gösteririz. [K13]

### 3.6 Çalışma sırası ve yeterlilik

1. Transaction Flow ve Read-Write Set belgelerini okuyup tek işlemi adım adım anlat. [K32] [K33]
2. MSP, endorsement ve private data kavramlarını gerçek kurum rollerine eşle. [K11] [K22] [K10]
3. B1'de gerçek sürüm ve konsensüsü doğrula; ordering dokümanıyla karşılaştır. [K09]
4. Mevcut kontrattaki durum geçişlerini B3 tablosuna aktar. [K40]
5. B5–B6 için sınırlı, yeniden üretilebilir kanıt topla; başarısız sonucu gizleme.
6. Kişi 3'e bir işlemin kesinleşme bilgisini nasıl vereceğini öğret; B sorularını prova et.

**Hazır olma ölçütü:** Bir işlemi imza girişinden valid commit'e kadar izlemek; peer/orderer ve kullanıcı onayı/endorsement ayrımlarını yapmak; quorum kaybını açıklamak; ağın gerçek sürümünü göstermek ve TPS ölçümünü tanımlamak.

## 4. Kişi 3: ZK, dijital kimlik ve uygulama entegrasyonu

### 4.1 Görevin tanımı

Bu kişi, kullanıcının kimliğinin ve yetkisinin nasıl doğrulandığını, hangi bilginin gizli kaldığını ve doğrulama sonucunun uygulamada nasıl kullanıldığını açıklar. QUANTURA-ID'nin ana sorumlusudur. IPFS ve API katmanının, kriptografi ve defterle birleşmesini sahiplenir. Canlı demoda ekranların ne gösterdiğini ve gösterilen sonucun arka planda hangi kanıta dayandığını anlatır.

**Öncelik A:** İspat edilen önerme, devre girdileri, güvenilen issuer, güncel yetki/iptal, tekrar kullanımın önlenmesi ve doğrulamanın gerçekten uygulandığı yer.

**Öncelik B:** Groth16/PLONK seçimi, kurulum güveni, IPFS gizliliği/sürekliliği ve API'nin işlem durumlarını doğru göstermesi.

### 4.2 Öğrenme notları

**ZK'nin üç temel sorusu:** “Neyi biliyorsun?”, “Hangi koşulu sağladığını kanıtlıyorsun?” ve “Doğrulayıcı ne öğreniyor?” birlikte cevaplanmalıdır. Prover, özel girdilerle bir ispat üretir; verifier, ispatı açık girdilere ve belirli bir doğrulama anahtarına göre kontrol eder. Geçerli ispat, tanımlı devredeki ilişkiyi kanıtlar. Gerçek dünyadaki belgenin doğru düzenlendiğini veya kullanıcının dürüst olduğunu kendiliğinden kanıtlamaz. [K14] [K15]

**QUANTURA-ID için örnek önerme:** “Kabul edilen kurumun tanıdığı ve iptal edilmemiş bir kimlik bilgisine sahibim; bu kimlik bilgisi, bu belge sürümü için gerekli yetki koşulunu sağlıyor; ispat bu işlem isteğine bağlı.” Bu bir **tasarım örneğidir**. Mevcut devrede gerçekten kontrol edilen koşullar tek tek işaretlenmeden tamamı uygulanmış gibi sunulmamalıdır.

**Açık ve özel girdiler:** Açık girdilerde politika sürümü, işlem/belge bağlamı, tanınan durum kökü ve isteğe özgü bağlayıcı bilgi bulunabilir. Özel girdilerde gizli nitelikler, sahiplik sırrı ve ilgili tanıklık bulunabilir. Hangi alanın gizli olduğu devreye bağlıdır. Kimliği açık bir API oturumuna bağlayıp sonra “sistem hiçbir zaman kimliği öğrenmiyor” demek tutarsız olabilir. Ağ adresi, zamanlama, işlem bağlantıları ve açıklanan nitelikler de mahremiyet değerlendirmesine girer.

**Circom'da devre ve witness:** Devre, geçerli kabul edilecek ilişkinin kısıtlarını tanımlar. Witness, bu ilişki için kullanılan değerlerdir. Bir değerin hesaplanması, o hesaplamanın doğrulayıcı tarafından zorunlu tutulmasıyla aynı değildir. Circom'da kısıt üretmeyen atama ile kısıtlı atama arasındaki fark öğrenilmelidir. Eksik kısıt, uygulama doğru örneklerde çalışırken yanlış örnekleri kabul etmesine yol açabilir. [K34]

**Groth16 ve PLONK:** Groth16 için devreye özgü kurulum gereksinimi, küçük ispatlar ve doğrulama maliyeti değerlendirilir. PLONK'ın özgün tasarımında evrensel ve güncellenebilir kurulum yaklaşımı vardır. “Evrensel”, her devrenin aynı doğrulama anahtarını kullandığı veya kurulum gereksiniminin yok olduğu anlamına gelmez. Seçim; kullanılan uygulama, devre boyutu, ispat üretme süresi, doğrulama süresi ve kurulum yönetişimiyle açıklanmalıdır. [K14] [K15] [K24]

**PQ sınırı:** Groth16 ve yaygın KZG tabanlı PLONK'ta kullanılan klasik cebirsel varsayımlar, sistemin uçtan uca PQ olduğu iddiasına dayanak oluşturmaz. Hash temelli STARK ailesi bir araştırma alternatifi olarak ele alınabilir; seçilen yapının sıfır bilgi özelliği, güvenlik varsayımları ve maliyetleri ayrıca değerlendirilir. “STARK'a geçtik” denmesi için uygulama kanıtı gerekir. [K14] [K15] [K16]

**DID ve VC'nin farklı işleri:** DID, yöntemine göre bir tanımlayıcıyı ve kontrol/doğrulama bilgilerini ilişkilendirir. VC ise issuer tarafından verilen doğrulanabilir iddiaları modeller; holder bunları sunabilir, verifier kontrol eder. DID kullanmak blokzinciri zorunlu kılmaz. VC veri modeli kullanmak da kendiliğinden PQ imza, gizli sunum veya güvenilir issuer sağlamaz. Kurumların hangi issuer'ları hangi yetkiler için kabul ettiği ayrı bir politika olmalıdır. [K20] [K21]

**ZK ile issuer imzasını bağlama:** “Gizli bir niteliğim var” ispatı, niteliği yetkili kurumun verdiğini tek başına göstermez. Tasarım; issuer imzasını devrede doğrulamalı veya tanınan, bütünlüğü korunmuş bir kayıt/taahhüt yapısıyla güven ilişkisini kurmalıdır. PQ imzayı devre içinde doğrulamanın maliyeti, devreye ve uygulamaya göre ölçülmelidir. Alternatif olarak issuer'ın yetkili kaydına ilişkin üyelik ve nitelik ilişkisini kanıtlamak düşünülebilir; bu, projede uygulanmış olduğu doğrulanmamış bir tasarım seçeneğidir. Kayıt kökünün kabulü, güncelliği ve PQ kimlik bağı yine açıklanmalıdır.

**İptal, süre ve tekrar kullanım:** Geçerli görünen eski bir kayıt köküne dayanmak, güncel yetkinin kanıtı olmayabilir. Süre kontrolünde kullanılan zamanın ve kabul edilen kökün kaynağı tanımlanmalıdır. İspat, gerekli işlem bağlamına bağlanmalı ve uygulama tekrar kullanım politikasını uygulamalıdır. Challenge veya nullifier gibi mekanizmalar amaca göre seçilir; yalnız isimlerini eklemek güvence sağlamaz. Kişi 2 ile aynı isteğin yeniden gelmesinin sonuçlarını belirleyin.

**IPFS:** CID, içerikle ilişkili adresleme ve bütünlük kontrolünde kullanılır. CID'nin bilinmesi erişim yetkisi değildir; içerik adresleme gizlilik sağlamaz. Gizli belge IPFS'e konacaksa şifreli içerik akışı, anahtar erişimi ve ağın açıklayabileceği metadata değerlendirilmelidir. Pinning, kopyalama ve yedekleme ise erişilebilirlik için işletilmelidir; “IPFS'e yükledik, sonsuza kadar durur” sonucu çıkarılamaz. [K29] [K38]

**İptal edilmiş kullanıcının eski kopyası:** Kullanıcının gelecekteki anahtar veya hizmet erişimini kesmek ile daha önce yetkili olarak aldığı açık içeriği geri almak farklı problemlerdir. Önceden alınan kopyanın ortadan kalktığı iddia edilmez. Kişi 1, anahtar rotasyonunun hangi yeni içerikleri koruyacağını; Kişi 3, erişim politikasının uygulamadaki etkisini anlatır.

**API ve kullanıcı deneyimi:** REST/HTTP, istemci uyumu ve kolay incelenebilir arayüz için; gRPC, tanımlı servis sözleşmesi ve uygun ortamlarda akışlı iletişim için değerlendirilebilir. OpenAPI, HTTP API sözleşmesini belgelemede kullanılır; yetkilendirmeyi kendisi uygulamaz. gRPC'nin servis tanımları, çağrı yaşam döngüsü ve hata durumları öğrenilmelidir. Seçim, projenin gerçek istemcilerine ve bakım ihtiyacına bağlanır. [K35] [K36]

**İşlemin kullanıcıya gösterilen durumu:** Arayüzün “istek alındı”, “onay bekliyor”, “ağa gönderildi”, “geçerli olarak kesinleşti” ve “reddedildi” durumlarını karıştırmaması gerekir. API dönüşü, Fabric commit kanıtı yerine geçmez. İşlem numarası ve hata nedeni boyunca iz sürülebilmelidir. Bir belgeyi okuma veya reddedilen erişim olayı, kendiliğinden deftere yazılmış sayılmaz; AUDIT kapsamı ayrıca tasarlanır.

### 4.3 Seçim ve alternatifleri savunma

| Seçim | Savunulabilecek gerekçe | Karşılaştırılacak alternatif | Kabul edilen bedel |
|---|---|---|---|
| Groth16 | Uygun devrede küçük ispat ve verimli doğrulama ihtiyacı | PLONK, hash temelli ispatlar | Devreye özgü kurulum, değişiklik yönetimi ve klasik varsayımlar |
| PLONK | Birden fazla devre için kurulum yaklaşımının esnekliği | Groth16 | Uygulamaya göre maliyet; kurulum ve PQ sınırının sürmesi |
| Circom/snarkjs | Devre oluşturma ve ispat üretme/doğrulama araç zinciri | Başka ZK geliştirme araçları | Kısıt hataları, sürüm ve üretilen anahtarların yönetimi |
| DID/VC | Kurumlar arası taşınabilir ve doğrulanabilir iddia ihtiyacı | Mevcut PKI, OIDC/kurumsal dizin | Issuer güveni, iptal, cüzdan ve entegrasyon yükü |
| ZK ile yetki kanıtlama | Karar için gereksiz niteliği açığa çıkarmadan koşul kontrolü | Açık rol kontrolü veya doğrudan VC sunumu | İspat üretme ve devre bakım maliyeti; her senaryoda gerekli değil |
| IPFS | İçerik adresleme ve uygun replikasyon modeli | S3 uyumlu nesne deposu veya kurum içi dosya hizmeti | Pinning, erişilebilirlik ve metadata yönetimi |
| REST/OpenAPI veya gRPC | İstemci türüne uygun sözleşme ve entegrasyon | Diğerinin kullanılması | İstemci desteği, proxy/ağ uyumu ve operasyonel karmaşıklık |

Her iki ispat sisteminin veya her iki API yaklaşımının canlıda birlikte kullanıldığı varsayılmamalıdır. Raporda aday olarak anılmalarıyla çalışan uygulamada seçilmeleri ayrıdır. Arayüzün framework'ü belgelerden doğrulanmadıkça isim eklenmez.

### 4.4 İş paketleri ve teslimler

| Görev | Yapılacak iş | Hazırlanacak çıktı | Tamamlanma ölçütü |
|---|---|---|---|
| **C1** | İspat edilen ilişkiyi tanımlama | Türkçe önerme, açık/özel girdiler, devre ve doğrulama anahtarı sürümü | İspatın kapsamadığı koşullar da yazılı |
| **C2** | ZK doğrulama örneklerini hazırlama | Geçerli, yanlış nitelikli, yanlış bağlamlı, süresi/iptali geçersiz örnekler | Devre kontrolü ile uygulama kontrolü ayrı gösteriliyor |
| **C3** | Kimlik güven zincirini çıkarma | Issuer, holder, verifier, anahtar kaydı, durum/iptal ve kabul politikası | “Bu bilgiyi kim verdi, neden güveniyoruz?” cevaplanıyor |
| **C4** | Belge ve depolama yolunu açıklama | Açık/şifreli veri, CID, anahtar erişimi, pinning ve yedek akışı | CID'nin gizlilik veya kalıcılık garantisi olmadığı gösteriliyor |
| **C5** | API–defter durum eşlemesini hazırlama | İstek/sonuç sözleşmesi, kimlik/yetki kontrolü, commit ve hata durumları | Ekran başarısı gerçek arka plan durumuyla eşleşiyor |
| **C6** | Uçtan uca demo ve ölçüm | Sentetik veri, adım listesi, ispat/erişim süreleri, ekran kaydı | Aynı senaryo tekrar edilebiliyor; olumsuz örnek ve yedek kayıt hazır |

C2'de bir kontrolün devrede bulunmaması otomatik olarak tüm tasarımın yanlış olduğunu göstermez; kontrolün hangi güvenilir katmanda uygulandığı ve atlanamadığı açıklanmalıdır. Çalışmayan bir bileşen C6'da maket veya tasarım olarak etiketlenir.

### 4.5 Kişi 3 için 15 jüri sorusu

**C-S01. ZK tam olarak neyi kanıtlıyor?**

Cevap: Yalnız tanımladığımız ilişkiyi: örneğin kabul edilen kimlik kaydına bağlı bir niteliğin, belirli işlemin yetki koşulunu sağlamasını. “Kimlik gizli” demeden önce açık girdileri ve sistemin başka yerlerde öğrendiklerini gösteririz. Kanıt: C1 önerme ve girdi tablosu.

**C-S02. Neden sıradan rol kontrolü yeterli değil?**

Cevap: Tek kurum bütün nitelikleri zaten biliyorsa basit rol kontrolü yeterli olabilir. ZK, kurumlar arası doğrulamada karar için gereksiz bilgiyi paylaşmama ihtiyacı varsa gerekçelenir. Kanıt: ZK olmadan açıklanan alanlar ile ZK yolunda açıklanan alanların karşılaştırması.

**C-S03. Neden Groth16, neden PLONK değil?**

Cevap: Devremizin değişme sıklığı, kurulum yönetimi ve ölçülen üretme/doğrulama maliyetiyle seçim yaparız. İkisini birden yazmak seçim gerekçesi değildir. Gerçekte hangisini kullanıyorsak onu ve kabul ettiğimiz bedeli söyleriz. Kanıt: kullanılan araç sürümü ve aynı devre için varsa karşılaştırma. [K14] [K15]

**C-S04. Trusted setup ne demek; siz nasıl yaptınız?**

Cevap: Bazı ispat sistemlerinde ortak parametrelerin üretilmesinde güven varsayımları vardır. Kullandığımız sistemin tören/parametre kaynağını, devreye bağını ve doğrulama adımlarını göstermeliyiz. Kaynağı bilinmeyen bir dosyayı kullanıp bu konunun çözüldüğünü söylemeyiz. Kanıt: parametre ve devre dosyalarının köken/sürüm kaydı. [K24]

**C-S05. ZK varken neden sistem tamamen PQ değil?**

Cevap: Mahremiyet ile kuantum saldırısına dayanıklılık ayrı özelliklerdir. Kullandığımız Groth16 veya KZG tabanlı PLONK yolu klasik varsayımlara dayanıyorsa bunu kapsam sınırı olarak belirtiriz. Kanıt: A6 ile C1'in ortak değerlendirmesi; Kişi 1 güvenlik varsayımını tamamlar. [K14] [K15]

**C-S06. Kullanıcı istediği niteliği kendi yazıp kanıt üretemez mi?**

Cevap: Güvenilir issuer'a bağ kurulmazsa bu ciddi bir eksiklik olur. Nitelik, kabul edilen imzalı credential'a veya doğrulanan kayıt yapısına bağlanmalıdır. Kanıt: değiştirilen niteliğin reddi ve issuer bağının nerede doğrulandığı.

**C-S07. ML-DSA imzasını devrenin içinde mi doğruluyorsunuz?**

Cevap: Mevcut devreyi açıp gerçek yolu söyleriz. Devre içinde değilse hangi kayıt/issuer mekanizmasına güvenildiğini açıklarız. “PQ imza var” ifadesi, ZK devresinin onu doğruladığı anlamına gelmez. Kanıt: C1 devre kapsamı ve C3 güven zinciri.

**C-S08. Dün yetkili olan biri bugün de erişebilir mi?**

Cevap: Güncel iptal, süre ve politika kontrolüne bağlıdır. Eski kök veya eski ispatı kabul edip etmediğimizi tanımlarız. Geçmişte indirilen açık kopyayı geri alamayız. Kanıt: iptal sonrası yeni isteğin sonucu ve kabul edilen durum kökünün kaynağı.

**C-S09. Geçerli ispat başka işlemde tekrar kullanılabilir mi?**

Cevap: İşleme özgü bağlama ve yeniden kullanım politikasına göre engellenmelidir. Belge sürümü, işlem bağlamı ve gerekli challenge bilgisi birlikte doğrulanır. Kanıt: aynı ispatın farklı bağlamda reddi; Kişi 2 yinelenen işlem davranışını tamamlar.

**C-S10. DID ile VC aynı şey mi; blokzincir şart mı?**

Cevap: DID tanımlayıcı/kontrol bilgisiyle, VC ise issuer'ın verdiği iddialarla ilgilidir. DID yöntemine göre çözümleme farklıdır; blokzincir zorunlu değildir. Projede defter kullanımını kurumlar arası ortak durum ihtiyacıyla ayrıca savunuruz. [K20] [K21]

**C-S11. Kurumun mevcut kimlik sistemiyle neden devam etmiyorsunuz?**

Cevap: Mevcut giriş altyapısını tümden değiştirmek zorunda değiliz. Kurumlar arası taşınabilir yetki ve mahremiyet gereksinimi varsa ek doğrulama katmanı anlamlı olabilir. Kanıt: hangi ihtiyacı mevcut sistemin, hangisini QUANTURA-ID'nin karşıladığına ilişkin entegrasyon tablosu.

**C-S12. CID'yi bilen kişi gizli belgeyi okuyabilir mi?**

Cevap: CID erişim kontrolü değildir. Koruma, şifreli içerik ve yetkili anahtar erişimiyle sağlanmalıdır. Ağın ve metadata'nın görünürlüğü ayrıca değerlendirilir. Kanıt: depolanan içeriğin şifreli olması ve anahtar verilmeden açılamaması. [K29]

**C-S13. IPFS düğümü kapanınca veya dosya silinince ne olur?**

Cevap: İçeriği sağlayan kopyaların durumuna bağlıdır. Pinning ve yedekleme planı gerekir. Kendi kopyamızı kaldırmak, başkasının aldığı kopyayı yok etmez. Kanıt: C4 kopya/erişilebilirlik politikası ve yetkili demo ortamındaki kesinti sonucu. [K38]

**C-S14. API “başarılı” dediğinde işlem bitti mi?**

Cevap: İsteğin kabulü ile defterde geçerli kesinleşme farklıdır. Ekranda bu durumları ayırıp işlem sonucunu doğrulanmış commit bilgisiyle ilişkilendiririz. Kanıt: C5 durum eşlemesi ve B2 işlem izi.

**C-S15. Canlı demoda hangi ölçümü ve hangi başarısızlığı göstereceksiniz?**

Cevap: İspat üretme/doğrulama ve uçtan uca tamamlanma sürelerini ayrı raporlarız. En az bir yetkisiz veya bağlamı değiştirilmiş isteğin reddini gösteririz. Kanıt: ortam bilgili ölçüm ve C6 senaryo kaydı; henüz ölçülmediyse hedef olarak etiketleriz.

### 4.6 Çalışma sırası ve yeterlilik

1. Teknik araçtan önce C1'de Türkçe ispat önermesini ve açık/özel girdileri yaz.
2. Groth16/PLONK makalelerinin amaç ve güven varsayımlarını, kullanılan snarkjs iş akışını incele. [K14] [K15] [K24]
3. Circom'da kısıt üretimini öğren; mevcut devrenin önerme alanlarını gerçekten zorladığını kontrol et. [K34]
4. DID/VC rollerini ve kurumun issuer kabul/iptal politikasını çiz. [K20] [K21]
5. C4–C5'i Kişi 1 ve Kişi 2 ile doğrula; ZK başarısının yetkili erişime nasıl dönüştüğünü izle.
6. C6 demosunu çalış; ispat dosyasını göstermekle kullanıcı senaryosunun tamamlandığını göstermenin farkını anlat.

**Hazır olma ölçütü:** İspat edilen koşulu bir cümlede söylemek; açık/özel girdileri göstermek; issuer ve iptal bağını açıklamak; ZK'nin PQ sınırını bilmek; şifreli depolama ile anahtar erişimini ayırmak ve ekran sonucunu gerçek işlem durumuna bağlamak.

## 5. Üç kişinin birlikte hazırlayacağı bölüm

### 5.1 Ortak anlatım: Aynı belgeyi uçtan uca takip edin

Üç ayrı teknoloji konuşmasını birbirine bağlamak için **tamamen sentetik bir kurumlar arası belge onay senaryosu** kullanın. Aynı belge kimliği, sürüm ve işlem kimliği bütün açıklamalarda korunsun. Aşağıdaki akış öneridir; gerçek sistemin sıralaması farklıysa doğrulanmış sırayla güncellenir.

| Adım | Kullanıcıya anlatılan olay | Ana sorumlu | Diğer kişiye devredilecek somut bilgi |
|---|---|---|---|
| 1 | Kurumlar, kabul edilen kimlik ve yetki politikasını tanımlar | Kişi 3 | Kişi 1'e issuer/anahtar bağı; Kişi 2'ye politika sürümü |
| 2 | Belgenin sürümü ve imzalanacak mesaj oluşturulur | Kişi 1 | Kişi 2'ye kanonik mesaj ve hash/algoritma bilgisi |
| 3 | Gizli içerik korunur ve uygun depolamaya alınır | Kişi 3 | Kişi 1 ile anahtar zarfı; Kişi 2'ye kayıt referansı/CID |
| 4 | İlgili kullanıcı, istenen işlem için yetki koşulunu kanıtlar | Kişi 3 | Doğrulanan bağlam, politika ve kanıt sürümü |
| 5 | Yetkili kişiler gereken sırayla doğru belge sürümünü imzalar | Kişi 1 | Kişi 2'ye doğrulama sonucu ve değişmeyen mesaj bağlamı |
| 6 | Chaincode iş kurallarını değerlendirir; ağ işlemi sıralar ve doğrular | Kişi 2 | Kişi 3'e işlem kimliği, kesinleşme ve geçerlilik durumu |
| 7 | Denetim olayı kaydedilir; gerekiyorsa Merkle/zaman kanıtıyla bağlanır | Kişi 2 | Kişi 1'e kanıt kapsamı; Kişi 3'e gösterilecek iz |
| 8 | Kullanıcı doğru son durumu ve yetkisine uygun içeriği görür | Kişi 3 | Üç kişinin de açıklayabildiği uçtan uca sonuç |

**Kritik bağ:** ZK ispatının, imzaların ve chaincode kararının farklı belge sürümleri için geçerli olması yeterli değildir. Aynı işlem bağlamını doğruladıkları gösterilmelidir. Hangi alanların imzaya/ispatın açık girdilerine/kontrat kontrolüne dahil olduğu A2, B3 ve C1'de karşılaştırılır.

### 5.2 Kişilerin birbirinden isteyeceği teslimler

| Teslim eden → Alan | Teslim | Alan kişinin kontrolü |
|---|---|---|
| Kişi 1 → Kişi 2 | A1–A3: Algoritma profili, mesaj kodlaması ve hibrit kabul kuralı | Chaincode/hizmet entegrasyonu aynı mesajı ve aynı kuralı mı kullanıyor? |
| Kişi 1 → Kişi 3 | A4: Anahtar kaydı, iptal ve içerik anahtarına erişim | Kullanıcı yetkisi kalktığında yeni anahtar erişimi ne oluyor? |
| Kişi 2 → Kişi 1 | B1: Ağ sürümü, MSP/CA/TLS ve ordering kimliği | “PQ kapsamı” tablosu gerçek ağla örtüşüyor mu? |
| Kişi 2 → Kişi 3 | B2–B3: İşlem durumu, ret nedenleri ve kesinleşme olayı | Arayüz hangi anda hangi mesajı gösteriyor? |
| Kişi 3 → Kişi 1 | C1–C3: İspat ilişkisi, issuer bağı ve kullanılan kriptografi | Güvenlik iddiasında klasik bir yol veya eksik bağ var mı? |
| Kişi 3 → Kişi 2 | C5: İstek sözleşmesi, tekrar deneme ve bağlam alanları | Aynı işlem iki kez gelir veya yetki değişirse ne oluyor? |

**Sıra bağımlılığı:** A1/B1/C1 birlikte netleşmeden karşılaştırma ve performans slaytları sonlandırılmaz. A2+B3+C1 uyumlu olmadan “uçtan uca demo hazır” denmez. B2+C5 tamamlanmadan ekranın başarı göstergesine güvenilmez.

### 5.3 Kişiler arası altı jüri sorusu

**O-S01. Bu kadar teknoloji gerçek bir ihtiyacı mı karşılıyor?**

İlk cevap Kişi 3: “Başlangıç problemimiz, kurumlar arasında belge yetkisi, ortak onay durumu ve denetim izinin birlikte yönetilmesi. Her bileşeni bu ihtiyaçlardan birine bağlayarak değerlendiriyoruz.” Kişi 1, uzun ömürlü imza/anahtar güvenliğini; Kişi 2, ortak durumun neden birden fazla kurumca tutulduğunu tamamlar. Kurumlar tek yöneticiye güveniyorsa daha basit mimarinin yeterli olabileceği kabul edilir. Gösterilecek kanıt: gereksinim–bileşen eşlemesi ve sade alternatif.

**O-S02. Bazı katmanlar klasikse projenin PQ katkısı ne?**

İlk cevap Kişi 1: “Katkımızı dönüştürdüğümüz ve doğruladığımız yollarla sınırlandırıyoruz. Belge imzalarını güçlendirmek fayda sağlayabilir; bu, bütün ağı dönüştürdüğümüz anlamına gelmez.” Kişi 2 ağ kimliği ve ordering, Kişi 3 ZK/credential yolunun durumunu belirtir. Kanıt: her satırı “doğrulandı / tasarım / hedef” olarak işaretlenmiş A6 matrisi.

**O-S03. Yetkisiz kullanıcı geçerli görünen bir belgeyi zincire yazdırabilir mi?**

İlk cevap Kişi 2: “İşlem kabulü; kimlik, yetki, imza, belge sürümü ve durum geçişi kontrollerinin sonucuna bağlı.” Kişi 3 yetki ispatının ve güncel issuer durumunun nerede kontrol edildiğini; Kişi 1 imzanın doğru mesaja bağını açıklar. Sadece arayüzde düğmeyi gizlemenin yeterli olmadığı belirtilir. Kanıt: yetkisiz isteğin güvenilir doğrulama katmanında reddi.

**O-S04. İnternet veya ağ bağlantısı giderse sistem ne yapar?**

İlk cevap Kişi 2: “Bağlantı kesilince hangi yerel işlemlerin yapılabildiğini ve hangilerinin ortak kesinleşme beklediğini ayırıyoruz.” Kişi 3 arayüzde bekleyen durumu ve tekrar denemeyi gösterir. Kişi 1, bağlantıdan önce atılmış imzanın yeniden bağlandığında hangi politika/zaman koşullarıyla değerlendirileceğini açıklar. Offline sıraya almak küresel onayla eşit değildir. Kanıt: B5 kesinti senaryosu ve sonrasında tutarlı durum.

**O-S05. Bu prototip yarın bir kurumda kullanılabilir mi?**

İlk cevap Kişi 3: “Hazır olan akışları ve pilot öncesi eksikleri ayrı listeliyoruz.” Kişi 2 kurulum, izleme, kurtarma ve yönetişim; Kişi 1 anahtar yönetimi, bağımsız inceleme ve kapsam sınırlarını belirtir. Prototip gösterimi, üretim kabulü veya kurumsal taahhüt yerine sunulmaz. Kanıt: ölçülebilir pilot kabul kriterleri ve sorumlu takvimi.

**O-S06. Güvenlik ve performans sonuçlarınız birlikte geçerli mi?**

İlk cevap Kişi 2: “Hangi güvenlik özellikleri açıkken ölçtüğümüzü gösteriyoruz; ayrı mikro ölçümleri uçtan uca sonuç diye birleştirmiyoruz.” Kişi 1 imza profili/hibrit politikasını, Kişi 3 devre ve proof maliyetini belirtir. Kanıt: aynı sürüm ve yapılandırmaya bağlı test çıktıları. Literatür değeri, hedef ve yerel ölçüm ayrı sütunlarda tutulur.

### 5.4 Herkesin ezbersiz cevaplayacağı ortak bilgiler

Her kişi kendi alanı dışındaki şu sekiz soruya 20–30 saniyede cevap verebilmelidir:

1. QUANTURA hangi kullanıcının hangi işini kolaylaştırıyor?
2. Neden tek bir merkezi veritabanı veya mevcut belge sistemi yeterli olmayabilir?
3. Dijital imza ile içerik şifrelemesi arasındaki fark ne?
4. Peer ve orderer hangi farklı işleri yapıyor?
5. ZK hangi belirli bilgiyi gizleyerek hangi koşulu kanıtlıyor?
6. IPFS'te CID ne sağlıyor, gizliliği hangi bileşen sağlıyor?
7. Demoda hangi modüller çalışıyor; hangileri hedef veya tasarım?
8. Sistemin en önemli sınırlaması ve sonraki doğrulama adımı ne?

Bir soru iki alanı kapsıyorsa ana sorumlu 30–45 saniyelik cevabı verir, sonra ilgili kişiye tek cümleyle devreder. Örnek: “Belge imzasının kapsamı bu; ağ kimliğinde nasıl uygulandığını arkadaşım tamamlasın.” Üç kişinin aynı cevabı art arda tekrar etmesi yerine her kişi bir yeni bilgi veya kanıt ekler.

### 5.5 Önceki değerlendirme puanlarına göre ek sahiplik

Verilen notların toplamı **74/100**. Aşağıdaki “puan farkı”, ölçüt tavanından alınan puanın çıkarılmasıdır; jürinin düşük puan verme nedenini göstermez. Ayrıntılı jüri yorumu olmadan nedenler kesinleştirilemez. Teknik uzmanlık dağılımını, sunumdaki diğer sorular için de sahiplikle tamamlamak faydalıdır.

| Ölçüt | Alınan / tavan | Puan farkı | Hazırlık sahibi | Final için hazırlanacak somut dayanak |
|---|---:|---:|---|---|
| Proje özeti | 12,67 / 15 | 2,33 | Kişi 3; üçü kontrol eder | Kullanıcı, problem, çözüm ve mevcut sonucu anlatan 60 saniye |
| Katma değer ve yenilikçilik | 11,00 / 15 | 4,00 | Kişi 1 + Kişi 2 | PQFabric ve sade alternatiflerle işlev bazında fark tablosu |
| Teknoloji kullanımı | 14,33 / 20 | 5,67 | Üçü; Kişi 2 birleştirir | Her seçimin ihtiyacı, alternatifi, bedeli ve çalışan kanıtı |
| Uygulanabilirlik | 11,00 / 15 | 4,00 | Kişi 2 | Tekrarlanabilir kurulum, pilot kabul ölçütleri, eksik listesi |
| Yaygın etki | 7,00 / 10 | 3,00 | Kişi 3 | İlk kullanıcı grubu ve ölçülebilir fayda; doğrulanmamış erişim sayısı yok |
| Sürdürülebilirlik | 6,33 / 10 | 3,67 | Kişi 3; maliyet girdileri diğerlerinden | Barındırma, anahtar işletimi, bakım ve güncelleme sorumluluğu |
| Proje takvimi | 3,67 / 5 | 1,33 | Kişi 2 | Teslim, bağımlılık, sorumlu ve kabul koşulu bulunan plan |
| Takım yapısı | 4,00 / 5 | 1,00 | Üçü | Bu dosyadaki sahiplik ve birbirinin işini devralabilme |
| Kaynakça ve rapor düzeni | 4,00 / 5 | 1,00 | Kişi 1 koordine eder | İddia–kaynak–uygulama kanıtı eşlemesi; sürüm/tarih tutarlılığı |

**Sürdürülebilirlik için cevap çerçevesi:** Kişi 3, “Sunucuyu kim işletecek, kullanıcıya kim destek verecek, maliyet kullanıcı/işlem/depolama arttıkça nasıl değişecek?” sorularını sahiplenir. Kişi 2 düğüm ve işletim kaynaklarını, Kişi 1 anahtar yönetimi ve kriptografik güncelleme yükünü sağlar. Kesin fiyat yoksa miktar ve varsayım tablosu kullanılır; elde edilmemiş müşteri veya anlaşma söylenmez.

## 6. Çalışma, teslim ve jüri provası planı

### 6.1 Yedi oturumluk hazırlık sırası

Takvim, final tarihine göre günlere dağıtılabilir. Her oturum için 60–90 dakika başlangıç bütçesi ayırın; okuma ve teknik kanıt toplama mevcut bilgiye göre ek süre gerektirir. Bu, sunuma hazırlık planıdır; sıfırdan güvenli ürün geliştirme veya akademik uzmanlaşma süresi değildir.

| Oturum | Kişi 1 | Kişi 2 | Kişi 3 | Ortak teslim |
|---|---|---|---|---|
| **1 — Gerçeği sabitleme** | A1 algoritma/kütüphane envanteri | B1 ağ/sürüm/topoloji envanteri | C1 ispat ilişkisi ve araç envanteri | Çalışıyor / kısmen / tasarım / hedef matrisi |
| **2 — Mekanizmayı öğrenme** | İmza, hibrit kural, KEM, A2 | İşlem akışı, endorsement, B2 | Açık/özel girdiler, issuer bağı, C3 | Her kişi diğerlerine 5 dakikalık öğretim yapar |
| **3 — Tercihi savunma** | PQ alternatifleri ve anahtar yönetimi | Fabric, DB/Besu ve konsensüs karşılaştırması | ZK, mevcut kimlik ve depolama karşılaştırması | Her kişi için bir karar tablosu ve kabul edilen bedel |
| **4 — Kanıtı hazırlama** | A3–A5: doğru/yanlış örnek ve ölçüm | B3–B6: kontrat, kesinti ve işlem ölçümü | C2, C4–C6: kimlik, depolama, arayüz/demo | Ham sonuçlara bağlı kanıt listesi; eksikler görünür |
| **5 — Katmanları birleştirme** | A6 kapsam kontrolü | Aynı işlem ve belge sürümünü takip etme | Ekran, proof ve depolama bağını takip etme | Tek sentetik senaryonun baştan sona gösterimi |
| **6 — Çapraz jüri** | Kişi 2'ye sorar, Kişi 3'ten soru alır | Kişi 3'e sorar, Kişi 1'den soru alır | Kişi 1'e sorar, Kişi 2'den soru alır | Her kişi için eksik üç cevap ve düzeltme görevi |
| **7 — Tam prova** | Güvenlik anlatımı ve yedek cevaplar | Mimari, kesinleşme ve teknik demo | Problem, kimlik/mahremiyet ve kapanış | Süreye uyan anlatım, hazır yedek demo, son durum listesi |

Vakit azsa bütün konuları yüzeysel ezberlemek yerine önce A1/A2/A6, B1/B2/B3 ve C1/C3/C5 tamamlanır. Bunlar yanlış güvenlik iddiasını ve kopuk demo anlatımını azaltan temel belgelerdir. Ardından mevcut kanıtı olan tek bir demo senaryosu prova edilir.

### 6.2 Her kişinin hazırlayacağı final paketi

Altı iş paketi tek klasör veya not setinde birleştirilebilir; altı ayrı sunum yapılması gerekmez. Her kişi şu dört parçayı teslim eder:

- **Bir sayfalık uzmanlık özeti:** Benim problemim, teknolojilerim, seçim gerekçem, alternatifim, kanıtım ve sınırım.
- **Kanıt notları:** İlgili A/B/C görevlerinin çıktısı, dosya veya ekran kaydı, sürüm/tarih, ölçüm koşulu ve beklenen sonuç.
- **15 soru kartı:** Kendi bölümündeki sorulara 20–40 saniyelik cevap; ardından gerekirse açılacak kanıt.
- **Sunum notu:** 90 saniyelik çekirdek açıklama ve 3 dakikalık ayrıntılı açıklama. Süreler resmî yarışma süresi değildir; prova araçlarıdır.

**Kişi 1'in bir sayfasında bulunacak cümle:** “Hangi algoritma hangi veriyi koruyor, kabul politikası ne ve sistemin hangi kısmı bu güvencenin dışında?”

**Kişi 2'nin bir sayfasında bulunacak cümle:** “Kim hangi işlemi onaylıyor, ağ ne zaman kesinleştiriyor ve kesintide ne değişiyor?”

**Kişi 3'ün bir sayfasında bulunacak cümle:** “Kullanıcı neyi ispatlıyor, doğrulayıcı ne öğreniyor ve bu sonuç erişim kararına nasıl bağlanıyor?”

### 6.3 Ortak kanıt kaydı şablonu

| Alan | Doldurulacak bilgi |
|---|---|
| İddia | Örnek: “Değiştirilmiş belge sürümüyle yapılan onay reddediliyor.” |
| Durum | Çalışan ve gösterilebilir / kısmen / tasarım / hedef |
| Ana sorumlu | Kişi 1, 2 veya 3 |
| Dayanak | İlgili standart veya tasarım gerekçesi |
| Uygulama kanıtı | Dosya/konfigürasyon, sürüm/commit, sentetik test girdisi ve gözlenen sonuç |
| Koşul ve sınır | Hangi ortamda geçerli; neyi kanıtlamıyor? |
| Gösterim | Ekran, log, tablo veya önceden alınmış kayıt |
| Son kontrol | Tarih ve kontrol eden kişi |

Kaynak, bir teknolojinin nasıl çalıştığını destekler. Sizin uygulamanızın o özelliği gerçekleştirdiğinin kanıtı ise kod/yapılandırma ve gözlenen sonuçtur. İkisini aynı sütuna sıkıştırmayın. Kanıt hazırlarken gerçek kullanıcı verisi, özel anahtar veya erişim sırrı kullanmayın.

### 6.4 Çapraz jüri provası

**İlk tur — Kavram:** Kişi 1, Kişi 2'ye; Kişi 2, Kişi 3'e; Kişi 3, Kişi 1'e kendi listesinden beş soru sorar. Soruyu soran kişi cevabı kestirmeden dinler ve anlamadığı kavramı işaretler.

**İkinci tur — İtiraz:** Aynı cevap için “Neden daha basit bir çözüm değil?”, “Bunu gerçekten yaptınız mı?”, “Hangi koşulda çalışmaz?” sorularından biri sorulur. Cevabı veren kişi yeni bir iddia üretmek yerine seçim gerekçesine veya kanıta döner.

**Üçüncü tur — Kanıt:** Bir iddia seçilip ilgili dosya/ekran en fazla 30 saniyede bulunur. Yalnız ezber cevap verilebiliyor, dayanak bulunamıyorsa hazırlık eksik sayılır.

**Dördüncü tur — Ortak soru:** O-S01–O-S06 üzerinden söz devri prova edilir. Ana sorumlu önce kısa cevabı verir; destek sorumlusu yalnız kendi katmanındaki eksik bağlantıyı tamamlar.

Bilmediğiniz bir ayrıntı için kullanılabilecek dürüst cevap: “Bu noktayı mevcut prototipte henüz doğrulamadık. Şu anki tasarım varsayımımız bu; doğrulamak için şu ölçümü/kontrolü yapacağız.” “Bilmiyoruz”un ardından araştırılabilir bir sonraki adım söylemek, kesin olmayan sonucu kesinleştirmekten daha savunulabilirdir.

### 6.5 Hazır olma puanlaması

Bu puanlama ekip içi öneridir; yarışmanın resmî değerlendirmesi değildir. Her ölçüt **0 = açıklayamıyor**, **1 = kısmen veya yardımla**, **2 = doğru, bağımsız ve örnekle açıklıyor** şeklinde değerlendirilir.

| Ölçüt | Kontrol sorusu |
|---|---|
| Kavramsal doğruluk | Teknolojinin sağladığı güvenceyi doğru anlatıyor mu? |
| Seçim gerekçesi | Bir alternatif ve tercih bedeli söyleyebiliyor mu? |
| Projeye bağ | Kendi teknolojisinin QUANTURA'daki kullanım yerini gösterebiliyor mu? |
| Kanıt kullanımı | İddiasını gerçek çıktı veya açıkça etiketlenmiş tasarımla destekliyor mu? |
| Sınır farkındalığı | Sağlanmayan güvenceyi veya kalan eksikliği doğru söylüyor mu? |
| Ekip bağlantısı | Girdi/çıktı bağıyla diğer kişiye söz devredebiliyor mu? |

**Önerilen hazırlık eşiği: 12 üzerinden en az 10; kavramsal doğruluk, kanıt ve sınır farkındalığında 0 olmamalı.** Eksik puan belirli bir göreve bağlanır: örneğin “Kişi 2, API kabulüyle commit'i karıştırıyor → B2 ve C5 birlikte tekrar edilecek.”

### 6.6 Canlı demo ve yedek plan

1. Tek bir sentetik belge ve önceden belirlenmiş rollerle başlayın; roller ile onay sırasını kısa açıklayın.
2. Başarılı akışı gösterin. İmza, yetki ve valid commit göstergelerinin anlamını ilgili kişi söylesin.
3. Tek bir olumsuz örnek gösterin: değiştirilmiş belge, yanlış yetki veya uygun başka bir kontrol. Süreyi çok sayıda varyasyonla tüketmeyin.
4. Bağlantı veya servis sorunu yaşanırsa ekrandaki gerçek durumu söyleyin. Önceden alınmış kaydı **kayıt olduğunu belirterek** açın.
5. Sonuç ekranından sonra “Bu demoda kanıtladığımız” ve “Pilot için kalan” iki kısa cümle kullanın.

**Kişi 2** ortamı başlatma ve teknik kurtarmayı, **Kişi 3** ekranda ilerleme ve kayıt geçişini, **Kişi 1** kesinti sırasında güvenlik sınırını doğru anlatmayı üstlenir. Önceden kayıt alınması canlı çalışmanın garanti olduğu iddiası değildir.

### 6.7 Son kontrol listesi

- [ ] Kişi 1–2–3 rolleri gerçek isimlerle eşleştirildi; herkes kendi A/B/C görevlerini biliyor.
- [ ] Kullanılan, aday olan ve yalnız alternatif olarak incelenen teknolojiler ayrıldı.
- [ ] Algoritma parametreleri, Fabric sürümü ve gerçek konsensüs doğrulandı.
- [ ] İmza, ZK ve kontrat aynı belge/işlem bağlamına bağlandı.
- [ ] Her kişi en az bir alternatif ve seçimin bedelini açıklayabiliyor.
- [ ] 45 kişisel ve 6 ortak sorunun zorlanan cevapları yeniden çalışıldı.
- [ ] Hedefler, literatür değerleri ve yerel ölçümler ayrı gösteriliyor.
- [ ] Demo, olumsuz örnek ve kayıt yedeği prova edildi.
- [ ] PQ kapsamı, ZK sınırı, anahtar iptali ve kesintili bağlantı için ortak cevap var.
- [ ] Sürdürülebilirlik, pilot, takvim ve maliyet sorularının sahibi belli.
- [ ] Sunumdaki kaynaklar ve gösterilecek kanıtlar kolay açılıyor.

## 7. Kaynaklar ve okumayı paylaşma

### 7.1 Proje belgeleri

Bu iş bölümü şu dört proje belgesindeki teknoloji ve modül kapsamına dayanır:

1. **METUChain Qore takım açıklaması** — takım ve proje bağlamı.
2. **metuchainqore-ödr** — proje raporu ve teknik yaklaşım.
3. **metuchainqore-özetsunumraporu** — özet sunum anlatısı.
4. **metuchainqore-sunumraporu** — sunum raporu ve mimari/teknoloji ifadeleri.

Önceki **QUANTURA Final Sunum Araştırma ve Jüri Hazırlığı** raporu problem, yenilikçilik, uygulanabilirlik, sürdürülebilirlik ve geniş jüri hazırlığını kapsar. Bu dosya, onun teknoloji bölümünü üç kişilik çalışma ve cevap sahipliğine dönüştürür. Proje dokümanları niyeti açıklar; güncel uygulama doğrulaması yerine geçmez.

### 7.2 Kim ne okuyacak?

| Okuyacak kişi | Önce okuyacağı kaynaklar | İkinci tur / ihtiyaç olduğunda |
|---|---|---|
| Kişi 1 | FIPS 203/204/205 [K03] [K04] [K05], hibrit terminoloji [K18], kuantum tehdit özeti [K06] | Rust [K37], HSM [K23], zaman damgası/kanıt yenileme [K25] [K26], kütüphane sınırları [K30], AEAD [K41] |
| Kişi 2 | Fabric işlem akışı [K32], MSP [K11], endorsement [K22], ordering [K09], read-write set [K33] | Private data [K10], chaincode [K40], Docker [K39], Besu QBFT [K12], PQFabric [K13] |
| Kişi 3 | Groth16/PLONK [K14] [K15], snarkjs [K24], Circom kısıtları [K34], DID/VC [K20] [K21] | STARK [K16], IPFS gizlilik/kalıcılık [K29] [K38], gRPC [K35], OpenAPI [K36] |
| Üçü | Proje belgeleri, gerçek sürüm/konfigürasyon envanteri ve ortak demo izi | Diğer kişinin bir sayfalık özeti ve altı ortak jüri cevabı |

Standart ve makalelerde önce amaç, güvenlik varsayımı, girdi/çıktı ve projenizde kullanılan parametreyi öğrenin. Bütün matematiksel türetimleri ezberlemek final hazırlığının ilk şartı değildir. Buna karşılık uygulamadaki profil, sürüm, kabul kuralı ve sınırlılığı açıklayabilmek gereklidir.

Kaynak kodları önceki raporla tutarlı tutulmuştur; bu nedenle numaralar kesintisiz değildir. Dinamik dokümantasyonda kullanılan yazılımın sürümüne ait sayfayı da kontrol edin. Aşağıdaki OpenAPI bağlantısı örneğin belirli bir sürüme aittir; projenizin bu sürümü kullandığı varsayılmamıştır.

### 7.3 Kaynak dizini

| Kod | Birincil kaynak |
|---|---|
| K03 | [NIST FIPS 203: ML-KEM][K03] |
| K04 | [NIST FIPS 204: ML-DSA][K04] |
| K05 | [NIST FIPS 205: SLH-DSA][K05] |
| K06 | [NIST IR 8105][K06] |
| K08 | [IETF RFC 8998][K08] |
| K09 | [Fabric: Ordering Service][K09] |
| K10 | [Fabric: Private Data][K10] |
| K11 | [Fabric: MSP][K11] |
| K12 | [Besu: QBFT][K12] |
| K13 | [Holcomb ve diğerleri: PQFabric, 2020][K13] |
| K14 | [Groth: Pairing-based Non-interactive Arguments, 2016][K14] |
| K15 | [Gabizon ve diğerleri: PLONK][K15] |
| K16 | [Ben-Sasson ve diğerleri: STARK, 2018][K16] |
| K18 | [IETF RFC 9794][K18] |
| K20 | [W3C DID Core v1.0, 2022][K20] |
| K21 | [W3C VC Data Model v2.0, 2025][K21] |
| K22 | [Fabric: Endorsement Policies][K22] |
| K23 | [Fabric: Hardware Security Module][K23] |
| K24 | [iden3/snarkjs resmî deposu][K24] |
| K25 | [IETF RFC 3161][K25] |
| K26 | [IETF RFC 4998: Evidence Record Syntax][K26] |
| K29 | [IPFS: Privacy and Encryption][K29] |
| K30 | [Open Quantum Safe: Security Policy][K30] |
| K32 | [Fabric: Transaction Flow][K32] |
| K33 | [Fabric: Read-Write Set Semantics][K33] |
| K34 | [Circom: Constraint Generation — resmî dokümantasyon kaynağı][K34] |
| K35 | [gRPC: Core Concepts][K35] |
| K36 | [OpenAPI Specification v3.0.3][K36] |
| K37 | [The Rust Programming Language: Ownership][K37] |
| K38 | [IPFS: Persistence][K38] |
| K39 | [Docker Compose — resmî dokümantasyon][K39] |
| K40 | [Fabric: Chaincode for Developers][K40] |
| K41 | [NIST SP 800-38D: GCM ve GMAC][K41] |

Erişim ve derleme tarihi: **24 Eylül 2026**. Teknik özelliklerin dayanağı birincil kaynaklardır; görev dağılımı, örnek senaryo, çalışma sırası ve prova puanlaması bu rapor için hazırlanmış önerilerdir.

[K03]: https://csrc.nist.gov/pubs/fips/203/final
[K04]: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf
[K05]: https://csrc.nist.gov/pubs/fips/205/final
[K06]: https://csrc.nist.gov/pubs/ir/8105/final
[K08]: https://www.rfc-editor.org/rfc/rfc8998.html
[K09]: https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html
[K10]: https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html
[K11]: https://hyperledger-fabric.readthedocs.io/en/latest/msp.html
[K12]: https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft
[K13]: https://arxiv.org/abs/2010.06571
[K14]: https://eprint.iacr.org/2016/260
[K15]: https://eprint.iacr.org/2019/953
[K16]: https://eprint.iacr.org/2018/046
[K18]: https://www.rfc-editor.org/rfc/rfc9794.html
[K20]: https://www.w3.org/TR/2022/REC-did-core-20220719/
[K21]: https://www.w3.org/TR/vc-data-model-2.0/
[K22]: https://hyperledger-fabric.readthedocs.io/en/latest/endorsement-policies.html
[K23]: https://hyperledger-fabric.readthedocs.io/en/latest/hsm.html
[K24]: https://github.com/iden3/snarkjs
[K25]: https://www.rfc-editor.org/rfc/rfc3161.html
[K26]: https://www.rfc-editor.org/rfc/rfc4998.html
[K29]: https://docs.ipfs.tech/concepts/privacy-and-encryption/
[K30]: https://openquantumsafe.org/liboqs/security.html
[K32]: https://hyperledger-fabric.readthedocs.io/en/latest/txflow.html
[K33]: https://hyperledger-fabric.readthedocs.io/en/latest/readwrite.html
[K34]: https://github.com/iden3/circom/blob/master/mkdocs/docs/circom-language/constraint-generation.md
[K35]: https://grpc.io/docs/what-is-grpc/core-concepts/
[K36]: https://spec.openapis.org/oas/v3.0.3.html
[K37]: https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html
[K38]: https://docs.ipfs.tech/concepts/persistence/
[K39]: https://docs.docker.com/compose/
[K40]: https://hyperledger-fabric.readthedocs.io/en/latest/chaincode4ade.html
[K41]: https://csrc.nist.gov/pubs/sp/800/38/d/final
