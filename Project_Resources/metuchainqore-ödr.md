





|İÇİ|NDEKİLER|
|---|---|
||**İÇİNDEKİLER ..................................................................................................... 2**|
|**1.**|**PROJE ÖZETİ ..................................................................................................... 3**|
|**2.**|**KATMA DEĞER VE YENİLİKÇİLİK .................................................................... 3**|
|**3.**|**TEKNOLOJİ KULLANIMI ................................................................................... 5**|
|**4.**|**UYGULANABİLİRLİK ......................................................................................... 9**|
|**5.**|**YAYGIN ETKİ .................................................................................................... 10**|
|**6.**|**SÜRDÜRÜLEBİLİRLİK ..................................................................................... 11**|
|**7.**|**PROJE TAKVİMİ............................................................................................... 12**|
|**8.**|**TAKIM YAPISI .................................................................................................. 14**|
|**9.**|**KAYNAKÇA ...................................................................................................... 14**|



# 1. PROJE ÖZETİ 

QUANTURA, mevcut blokzincir ekosistemlerinin ve dijital altyapıların büyük çoğunluğunda kullanılan açık anahtarlı kriptografik yapıların (ECDSA, RSA) kuantum bilgisayarlar aracılığıyla kırılabilir hale gelme tehlikesine karşı geliştirilmiş, Türkiye'ye özgü egemen bir post-kuantum Dağıtık Defter Teknolojisi (DLT) protokolüdür. 

Proje; Ulusal Standartlar ve Teknoloji Enstitüsü'nün (NIST) 2024 yılında resmi standart olarak yayımladığı ML-DSA (CRYSTALS-Dilithium) ve SLH-DSA (SPHINCS+) postkuantum imza algoritmalarını, Sıfır Bilgi İspat (ZK-Proof) tabanlı gizlilik mekanizmalarıyla ve izinli bir DLT mimarisiyle birleştirerek önemli sektörlere hizmet verebilecek modüler bir güven altyapısı oluşturmaktadır [1][2]. Savunma sanayii öncelikli kullanım alanı olarak belirlenmiş olmakla birlikte QUANTURA; sağlık, finans ve kamu yönetimi gibi diğer önemli sektörlere de aynı temel altyapı üzerinden genişletilebilme potansiyeline sahip bir şekilde tasarlanmıştır. Protokol; kuantuma dayanıklı dijital kimlik yönetimi (QUANTURA-ID), belge imzalama ve akıllı kontrat sözleşme modülü (QUANTURA-SIGN) ile değiştirilemez denetim kaydı (QUANTURA-AUDIT) olmak üzere üç işlevsel modülden oluşmaktadır. Türkiye'nin dışarıdan temin etmek zorunda kalmaksızın kendi post-kuantum dijital güven altyapısını inşa etmesini hedefleyen QUANTURA, TEKNOFEST Blokzincir Yarışması'nın 'Blokzincir Kriptolojisi' ve 'Blokzincir Güvenliği' temalarını doğrudan karşılamakta; aynı zamanda 'Seçilmiş DLT Uygulama Alanları' başlığıyla da örtüşmektedir. 

# 2. KATMA DEĞER VE YENİLİKÇİLİK 

# 2.1 Problem Tanımı 

Günümüzde blokzincir ağlarının ve dijital altyapıların büyük bir kısmı, güvenliğini Eliptik Eğri Dijital İmza Algoritması'na (ECDSA) ve RSA tabanlı şifreleme sistemlerine dayandırmaktadır. Bu algoritmalar, klasik bilgisayarlar açısından kırılması mümkün olmayan matematiksel problemlere dayanmaktadır. 

Ancak kuantum bilgisayarların pratikte uygulanabilir hale gelmesiyle bu güvenlik varsayımı köklü biçimde değişecektir. Shor algoritması, bir kuantum bilgisayarın 

ECDSA ve RSA tabanlı imzaları polinomsal zamanda kırabilmesini mümkün kılmaktadır [3]. Bu tehdit yalnızca gelecekteki sistemleri değil, bugünkü altyapıları da hedef almaktadır: 'Harvest Now, Decrypt Later' saldırı senaryosunda siber saldırganlar bugün şifrelenmiş verileri kaydedip, kuantum bilgisayar geliştikten sonra geriye dönük olarak deşifre edebilir [4]. 

Bu tehdidin savunma sanayii açısından önemi son derece kritiktir. Gizlilik ömrü onlarca yıl olan savunma sözleşmeleri, teknik şartnameler, personel yetki belgeleri ve tedarik zinciri kayıtları, bugün imzalanıp saklanırken yarın kuantum saldırısına açık duruma gelmektedir. Bunun yanı sıra sağlık verilerinin, finansal işlemlerin ve kamu belgelerinin de uzun vadeli kriptografik güvencesi aynı tehditle karşı karşıyadır. 

# 2.2 Mevcut Çözümler ve Eksiklikleri 

Blokzincir güvenliği ve post-kuantum kriptografi alanlarında bugüne kadar çeşitli girişimler ortaya konmuştur; ancak hiçbiri QUANTURA'nın önerdiği birleşik yaklaşımı sunamamaktadır: 

•       Hyperledger Fabric kurumsal DLT altyapısı sunmakla birlikte post-kuantum kriptografi desteği barındırmamaktadır. ECDSA tabanlı kalmaya devam etmekte, savunmaya özgü gizlilik katmanlarından yoksundur. 

•       ESSIF (AB Avrupa Dijital Kimlik Çerçevesi) yalnızca kimlik yönetimi katmanına odaklanmakta, savunma ve denetim modüllerini içermemekte ve post-kuantum geçişine yönelik bir plan sunmamaktadır [5]. 

•       NIST PQC Kılavuzu kriptografik standartları tanımlamakla birlikte herhangi bir DLT entegrasyonu veya sektörel uygulama çerçevesi sunmamaktadır [1]. 

•       QRL (Quantum Resistant Ledger) gibi post-kuantum odaklı blokzincir projeleri mevcuttur; ancak bunlar genel amaçlı halka açık zincirler olup savunma gereksinimlerine uygun izinli mimariden, gizlilik katmanından ve hibrit geçiş mekanizmasından yoksundur [6]. 

# 2.3 QUANTURA'nın Yenilikçi Yanı 

QUANTURA'yı mevcut çözümlerden ayıran dört temel özgünlük bulunmaktadır: 

**Hibrit Geçiş Katmanı:** Yalnızca post-kuantum imzaya geçmek yerine hem ECDSA hem de Dilithium imzasını eş zamanlı olarak üretebilen çift imza mekanizması sunulmaktadır. Bu sayede mevcut sistemlerle geriye dönük uyumluluk korunurken kuantum sonrası güvence de sağlanmaktadır. Geçiş döneminde hiçbir sistem kesintiye uğramamaktadır. 

**Savunma Odaklı İzinli Mimari:** Halka açık blokzincirler savunma kullanımına uygun değildir. QUANTURA, node yetkilendirme hiyerarşisini devlet otoritelerinden alt yüklenicilere uzanan katmanlı bir yapıyla yönetmekte; kuantuma dayanıklı konsensüs mekanizmasını dijital savaş ortamındaki kesintili bağlantı koşullarına uyarlı biçimde tasarlanmaktadır. 

**ZK-Proof Entegrasyonu:** Gizli veriler açığa çıkarılmadan doğrulama yapılabilmektedir. 'Bu personel bu projeye yetkili mi?' sorusu, kişinin diğer bilgileri ifşa edilmeksizin kriptografik olarak cevaplanabilmektedir. Bu mekanizma, savunma sanayiinde bilmesi gereken (need-to-know) prensibini dijital katmanda uygulanabilir kılmaktadır. 

**Yerli ve Milli Protokol:** Türkiye'nin kritik altyapısının yabancı bir protokole bağımlı olmamasını sağlayan bu yaklaşım, hem stratejik özerklik hem de teknoloji üretimi açısından yarışmanın vizyonuyla doğrudan örtüşmektedir. 

# 3. TEKNOLOJİ KULLANIMI 

# 3.1 Genel Mimari 

QUANTURA dört katmanlı bir mimari üzerine inşa edilmiştir. Her katman bağımsız olarak kendi işlevini yerine getirirken bir üst katmana hizmet edecek biçimde tasarlanmıştır. Bu modüler yapı sayesinde sektöre özgü ihtiyaçlar temel alt yapıyı değiştirmeden üst katmanlarda da karşılanabilmektedir. 







|**Katman**<br>**Katman**|**İsim**<br>Quantum-Safe|**İşlev**<br>Post-kuantum imza motoru ve ZK-Proof gizlilik|
|---|---|---|
|**0**|Core|katmanı|









|**Katman**|QUANTURA|İzinli DLT, çok katmanlı node topolojisi|
|---|---|---|
|**1**|Zinciri||
|**Katman**|Protokol Modülleri|QUANTURA-ID,<br>QUANTURA-SIGN,|
|**2**||QUANTURA-AUDIT|
|**Katman**|Sektörel|Savunma,<br>Sağlık,<br>Finans,<br>Kamu<br>yönetimi|
|**3**|Uygulama|modülleri|



# 3.2 Katman 0: Post-Kuantum Kriptografik Temel 

Tüm mimarinin güvenlik garantisini sağlayan bu katman iki temel bileşenden oluşmaktadır: 

**Post-Kuantum İmza Motoru:** NIST FIPS 204 standardına uygun ML-DSA (CRYSTALS-Dilithium) Seviye 3 ve FIPS 205 standardına uygun SLH-DSA (SPHINCS+) algoritmalarını desteklemektedir [1][2]. Dilithium, modüler kafes problemine (Module Learning With Errors - MLWE) dayanmakta ve bugüne kadar bilinen tüm kuantum saldırılarına karşı kanıtlanmış güvenlik sağlamaktadır. SPHINCS+ ise hash tabanlı bir imza şeması olup kuantuma karşı dayanıklılığı farklı matematiksel temele dayandırmaktadır; bu da çeşitlendirme güvencesi sunmaktadır [7]. 

**Hibrit İmza Mekanizması:** Geçiş dönemine özgü bu mekanizma, her imzalama işleminde hem klasik ECDSA hem de Dilithium imzasını eş zamanlı üretmektedir. Mevcut sistemler ECDSA imzasını doğrularken eş zamanlı olarak QUANTURA uyumlu sistemler her iki imzayı da kontrol etmektedir. Bu yaklaşım, RFC 8998 ve IETF PQC Hybrid Schemes taslak standartlarıyla uyumludur [8]. 

**ZK-Proof Gizlilik Motoru:** Groth16 ve PLONK ispat sistemleri üzerine Circom ile tasarlanmış devreler kullanılmaktadır. ZK-SNARK tabanlı seçici ifşa; savunmada sadece bilinmesi gereken bilgi prensibini, sağlıkta hasta mahremiyetini, finansta işlem gizliliğini aynı kriptografik çerçevede uygulanabilir kılmaktadır [9]. 

# 3.3 Katman 1: QUANTURA Zinciri 

Hyperledger Fabric çerçevesi üzerine inşa edilmiş, savunma gereksinimlerine uygun biçimde modifiye edilmiş bir izinli DLT katmanıdır. Konsensüs mekanizması PBFT tabanlı olmakla birlikte elektronik harp ortamında node'ların aralıklı ve düşük bant genişlikli bağlantıyla çalışabilmesine olanak tanıyan Gecikmelere Dayanıklı Ağ modifikasyonu içermektedir [10]. 

Node topolojisi üç katmana ayrılmıştır: Savunma Sanayii Başkanlığı ve yetkili devlet otoriteleri tam yetkili Tier-1 node'ları işletmekte; ASELSAN, TAI, ROKETSAN gibi ana yükleniciler ve Sağlık Bakanlığı gibi kamu kurumları sektörel yetkili Tier-2 node'ları yönetmekte; alt yükleniciler, hastaneler ve bankalar sınırlı okuma/yazma yetkisiyle Tier-3 node'ları olarak konumlandırılmaktadır. 

Zincir üzerinde yalnızca Dilithium imzalı hash değerleri, ZK ispat sonuçları ve erişim logları tutulmaktadır. Verinin kendisi CRYSTALS-Kyber ile şifrelenmiş biçimde IPFS üzerinde saklanmakta, zincir bir depolama sistemi olarak değil, güven kayıt defteri olarak işlev görmektedir. 

# 3.4 Katman 2: Protokol Modülleri 

# QUANTURA-ID (Kimlik Modülü): 

W3C DID (Decentralized Identifiers) ve Doğrulanabilir Kimlik Bilgileri standartlarına uygun biçimde tasarlanan bu modül, kişi, kurum ve cihaz kimliklerini Dilithium tabanlı Self-Sovereign Identity çerçevesinde yönetmektedir [11]. Kimlik hiyerarşisi sayesinde bir mühendis hem 'ASELSAN çalışanı' hem 'Gizli Proje X yetkisi' hem 'Mühendislik lisansı' sertifikalarını tek dijital cüzdanda taşırken her bağlamda yalnızca ilgili sertifikayı seçici olarak sunabilme kabiliyetine sahiptir. 

# QUANTURA-SIGN (Belge ve Sözleşme Modülü): 

Kritik belgelerin zaman damgalı (RFC 3161 uyumlu) ve kuantuma dayanıklı imzayla mühürlendiği bu modül, akıllı kontrat tabanlı çok taraflı imza akışlarını yönetmektedir. Savunma sözleşmelerinde Savunma Sanayii Başkanlığı onayı, hukuk birimi onayı, yüklenici imzası ve muhasebe onayı gibi sıralı imza süreçleri otomatize edilmektedir. Belgenin 20 yıl sonra bile o tarihte imzalandığının ispatlanabilmesini kritik bir özellik olarak öne çıkmaktadır. 

# QUANTURA-AUDIT (Denetim Modülü): 

Kimin neye ne zaman eriştiğinin ve hangi işlemi gerçekleştirdiğinin inkâr edilemez biçimde kayıt altına alındığı bu modül, savunmada iç tehdit tespitini, sağlıkta KVKK uyumluluğunu ve finansta regülatör denetimini desteklemektedir. Yüksek hacimli log verisi için Merkle ağacı tabanlı toplu imzalama uygulanarak performans optimizasyonu sağlanmaktadır. 

# 3.5 Teknik Yığın 





|**Bileşen**<br>**İmza Algoritması**|**Teknoloji**<br>ML-DSA/Dilithium3 (NIST FIPS 204), SLH-DSA (FIPS 205)|
|---|---|
|**Anahtar Kapsülleme**|CRYSTALS-Kyber (ML-KEM, NIST FIPS 203)|
|**DLT Çerçevesi**|Hyperledger Fabric 2.x (modifiye PBFT + DTN)|
|**ZK İspat Sistemi**|Groth16 / PLONK (Circom devre tasarımı)|
|**Kimlik Standardı**|W3C DID + Verifiable Credentials|
|**Akıllı Kontrat**|Go Chaincode (Fabric), EVM uyumlu katman|
|**Şifreli Depolama**|IPFS + Kyber şifreli içerik adresleme|
|**API Katmanı**|gRPC + REST, OpenAPI 3.0 uyumlu|



# 3.6 Test ve Analiz Planı 

Proje kapsamında üç ana test ve analiz ekseni belirlenmiştir: 

- Kriptografik Doğrulama: NIST PQCryptography test vektörleri kullanılarak Dilithium imza üretme/doğrulama doğruluğu, hibrit imza mekanizmasının geriye dönük uyumluluğu ve ZK devre bütünlüğü ile test edilecektir. 

•       Performans Kıyaslama: Dilithium3 imza süresi ECDSA-256 ile karşılaştırılacak, 100 node'lu permissioned ağda TPS ve gecikme ölçümleri gerçekleştirilecek, SPHINCS+ anahtar boyutu ve imzalama süresi analiz edilecektir. 

•       Güvenlik Analizi: Grover algoritması saldırısına karşı simetrik anahtar uzunluğu analizi, PBFT konsensüsünün Bizans hata toleransı sınır testleri ve ZK devrelerinin ses/tamlık/sıfır bilgi özelliklerinin biçimsel doğrulaması yürütülecektir. 

# 4. UYGULANABİLİRLİK 

# 4.1 Kısa Vadeli Uygulama Senaryoları 

QUANTURA'nın birinci aşama uygulaması savunma sanayii ekosistemi üzerinde yoğunlaşmaktadır. Üç somut pilot senaryo belirlenmiştir: 

**Senaryo 1 — Tedarik Zinciri Parça Özgünlüğü:** Bir insansız hava aracı için üretilen kritik öneme sahip bir elektronik bileşenin; üretici fabrikadan kalite kontrol birimine, oradan lojistik sağlayıcıya ve nihai montaj noktasına kadar her bir el değiştirmesinin QUANTURA-SIGN aracılığıyla Dilithium imzalı olarak zincire işlenmesiyle sahte veya standart dışı parçanın sisteme girişi kriptografik olarak engellenmektedir. 

**Senaryo 2 — Gizli Belge Erişim Yönetimi:** Savunma projelerinde görev yapan personelin gizlilik dereceli teknik şartnamelere erişiminin QUANTURA-ID üzerinden yönetilmesiyle ve ZK-Proof aracılığıyla kişinin sahip olduğu yetki merkezi bir Active Directory sunucusuna değil, zincire sorulmakta; kimin hangi belgeye eriştiği QUANTURA-AUDIT üzerinden değiştirilemez biçimde kayıt altına alınmaktadır. 

**Senaryo 3 — Akıllı Kontrat Savunma Sözleşmesi:** Bir Savunma Sanayii Başkanlığıyüklenici sözleşmesinin teslim edilme koşullarının, ödeme tetikleyicilerinin ve performans kriterlerinin QUANTURA-SIGN'ın çok taraflı imza akışına gömülmesi. Teslim koşulu sağlandığında ödeme otomatik tetiklenmekte ve gizli kalması gereken bilgiler ZK ile maskelenmektedir. 

# 4.2 Orta Vadeli Genişleme 

Savunma sanayiinde pilot aşama tamamlandıktan sonra aynı altyapı çerçevesinde sağlık ve finans sektörlerine genişleme planlanmaktadır. Sağlık sektöründe Türkiye'nin 

merkezi Sağlık Bilgi Sistemi ile entegrasyon ve ilaç tedarik zinciri sahteciliğiyle mücadele birincil odak noktalarından biri olarak belirlenmiştir. Finans sektöründe ise BDDK ve SPK'nın kripto varlık regülasyon altyapısına uyumlu denetim kaydı modülü öne çıkmaktadır. 

# 4.3 Ticarileşme Potansiyeli 

QUANTURA'nın iş modeli üç katmandan oluşmaktadır: Açık kaynak olarak yayımlanan protokol çekirdeği üzerinden kurumsal destek ve entegrasyon hizmetleri, savunma ve kamu alımları için Savunma Sanayii Başkanlığı/TÜBİTAK BİLGEM iş ortaklıkları ve uluslararası pazarda NATO ülkelerine yönelik egemen post-kuantum DLT altyapısı satışı. NATO'nun 2025-2030 post-kuantum geçiş takvimi, Türkiye'nin bu alanda üreten bir konumda yer alması için doğrudan bir pencere sunmaktadır [12]. 

TÜBİTAK 1501 ve ARDEB programları ile Savunma Sanayii Araştırma Geliştirme Faaliyetlerini Destekleme Fonu (SAGEB) kapsamında araştırma finansmanı hedeflenmektedir. Teknoloji hazırlık düzeyi (TRL) açısından proje mevcut akademik bulgular üzerine inşa edilmekte olup ön çalışmalar TRL 3-4 seviyesine denk gelmektedir. 

# 5.    YAYGIN ETKİ 

# 5.1 Savunma Sanayii Etkisi 

QUANTURA'nın savunma ekosistemindeki doğrudan etkisi üç boyutta değerlendirilebilir: Stratejik güvenlik açısından 'Harvest Now, Decrypt Later' tehdidine karşı günümüzde kullanılan savunma altyapısını koruma altına almak; operasyonel verimlilik açısından akıllı kontrat tabanlı sözleşme otomasyonuyla tedarik süreçlerini hızlandırmak; tedarik zinciri bütünlüğü açısından ise sahte veya standart dışı parça riskini kriptografik güvenceyle ortadan kaldırmak. 

ASELSAN, TAI, ROKETSAN ve yüzlerce alt yükleniciden oluşan Türk savunma sanayii ağının tamamına ölçeklenebilir bir altyapı, sektörün dijital güvenlik seviyesini sistem genelinde yükseltme kapasitesine sahiptir. 

# 5.2 Sektörler Arası Toplumsal Etki 

Aynı protokol altyapısının sağlık sektöründe uygulanması hasta verisi mahremiyetini KVKK ve GDPR standartlarında güvence altına alırken ilaç tedarik zinciri sahteciliğini de önleyebilecektir. Türkiye'de sahte ilaç problemi her yıl ciddi sağlık ve ekonomik kayıplara yol açmaktadır; Dilithium imzalı tedarik zinciri kaydı bu soruna sistematik bir çözüm sunmaktadır. 

Kamu yönetimi alanında ise e-Devlet kimlik altyapısının kuantuma dayanıklı hale getirilmesi, dijital noter işlemlerinin güvenliğinin artırılması ve kamu ihale süreçlerinde şeffaflığın kriptografik güvenceyle desteklenmesi başlıca etkiler olarak öngörülmektedir. 

# 5.3 Uluslararası Konumlanma 

NATO'nun 2030 hedefleri kapsamında yayımladığı post-kuantum geçiş kılavuzu, üye ülkelerin kritik iletişim altyapılarını kuantuma dayanıklı kriptografiye taşımasını zorunlu kılmaktadır [12]. Türkiye'nin bu geçişi yerli bir protokol üzerinden gerçekleştirmesi hem stratejik bağımsızlık hem de ittifak içindeki teknoloji ihracat potansiyeli açısından önemli bir fırsat teşkil etmektedir. QUANTURA, Türkiye'yi bu alanda alıcı değil üretici konumuna taşıyabilecek bir platform niteliği taşımaktadır. 

# 6. SÜRDÜRÜLEBİLİRLİK 

# 6.1 Teknik Sürdürülebilirlik 

QUANTURA'nın teknik sürdürülebilirliği, modüler mimarisi sayesinde sağlam bir altyapı üzerinde kurgulanmıştır. Kriptografik algoritmaların modüler tanımlanması, NIST'in gelecekteki standart güncellemelerinin mevcut altyapıyı bozmaksızın sisteme entegre edilmesini mümkün kılmaktadır. Açık kaynak protokol çekirdeği, akademik topluluk ve sektör paydaşlarının katkılarıyla birlikte mimarinin sürekli geliştirilmesini destekleyecektir. Hyperledger Fabric'in kurumsal destek ekosistemi de teknik süreklilik açısından güçlü bir dayanak sunmaktadır. 

Dilithium algoritmasının klasik bilgisayarlardaki performansı kurumsal uygulama alanlarında kabul edilebilir olmakla birlikte yüksek frekanslı işlem gerektiren senaryolarda Merkle ağacı tabanlı toplu imzalama optimizasyonu devreye alınacaktır. 

# 6.2 Finansal Sürdürülebilirlik 

Projenin finansal sürdürülebilirliği çok katmanlı bir gelir modeliyle desteklenmektedir: Açık kaynak çekirdek üzerinden kurumsal destek, entegrasyon ve özelleştirme hizmetleri; savunma ve kamu kurumları için proje bazlı entegrasyon geliştirme sözleşmeleri; Tier-1 ve Tier-2 node operatörlerine yönelik protokol lisanslama ile birlikte kısa vadede TÜBİTAK ve SAGEB araştırma desteklerinin yanı sıra Savunma Sanayii Başkanlığı'nın yerli yazılım geliştirme teşviklerinden yararlanılması hedeflenmektedir. 

# 6.3 Risk Analizi ve Azaltma Stratejileri 







|**Risk**<br>NIST<br>standart<br>güncellemesi|**Olasılık**<br>Düşük|**Azaltma Stratejisi**<br>Modüler algoritma katmanı; yeni standardın<br>kolayca entegrasyonu|
|---|---|---|
|Dilithium<br>performans<br>darboğazı|Orta|Merkle toplu imzalama, asenkron doğrulama|
|Kurumsal<br>benimseme<br>direnci|Orta|Hibrit geçiş katmanı; mevcut sistemlerle<br>uyumluluk|
|Nitelikli insan kaynağı<br>eksikliği|Orta|Üniversite iş birlikleri; TÜBİTAK BİLGEM<br>ortaklığı|
|Yasal/regülatif belirsizlik|Düşük|BDDK, BTK ile erken diyalog; uluslararası<br>standart uyumu|



# 7. PROJE TAKVİMİ 

Proje dört ana iş paketi ve toplamda 6 aylık bir geliştirme takvimi çerçevesinde planlanmıştır. Aşağıdaki tablo her iş paketini alt faaliyetleriyle birlikte göstermektedir. 









|**İş Paketi**<br>**İP-1:**<br>**Temel**<br>**Kriptografi**<br>**Geliştirme**|**Alt Faaliyet**<br>Dilithium3<br>/<br>SPHINCS+<br>uygulama|**Başlang**<br>Ay 1|**ıç**<br>**Bitiş**<br>Ay 3|
|---|---|---|---|
||Hibrit imza mekanizması|Ay 1|Ay 2|
||ZK devre tasarımı (Circom)|Ay 1|Ay 3|
|**İP-2:**<br>**QUANTURA**<br>**Zinciri**<br>**Geliştirme**|Hyperledger Fabric kurulumu|Ay 2|Ay 4|
||DTN<br>konsensüs<br>modifikasyonu|Ay 2|Ay 4|
||Node yetki hiyerarşisi|Ay 2|Ay 4|
|**İP-3: Protokol Modülleri**|QUANTURA-ID (DID/VC)|Ay 3|Ay 6|
||QUANTURA-SIGN<br>akıllı<br>kontrat|Ay 3|Ay 5|
||QUANTURA-AUDIT<br>denetim<br>katmanı|Ay 3|Ay 6|
|**İP-4: Test, Entegrasyon ve**<br>**Pilot**|Kriptografik doğrulama testleri|Ay 4|Ay 6|
||Performans kıyaslama|Ay 4|Ay 6|
||Savunma pilot senaryosu|Ay 5|Ay 6|
||Raporlama ve dokümantasyon|Ay 5|Ay 6|



# 8.    TAKIM YAPISI 

Ekip, post-kuantum kriptografi, dağıtık sistem mimarisi ve blokzincir uygulama geliştirme alanlarında uzmanlaşmış üyelerden oluşmaktadır. Görev dağılımı aşağıdaki tabloda özetlenmiştir. 







|**Rol**<br>**Kriptografi**|**Uzmanlık Alanı**<br>Post-kuantum<br>kriptografi, DLT|**Sorumluluklar**<br>Mimari tasarım, Dilithium/SPHINCS+<br>implementasyonu, teknik koordinasyon|
|---|---|---|
|**Blokzincir**|Hyperledger Fabric,|Zincir<br>mimarisi,<br>Go<br>Chaincode,|
|**Geliştirici**|akıllı kontrat|konsensüs modifikasyonu|
|**ZK Mühendisi**|ZK-SNARK, Circom,<br>kriptografi|Devre tasarımı, Groth16/PLONK ispat<br>sistemleri|
|**Güvenlik**|Ağ güvenliği, Analiz|Güvenlik analizi, penetrasyon testleri,|
|**Araştırmacısı**||risk değerlendirmesi|
|**Full-Stack**|API<br>geliştirme,|REST/gRPC API, ön yüz, DID/VC|
|**Geliştirici**|sistem entegrasyonu|modülleri|



# 9. KAYNAKÇA 

- [1] NIST., (2024). FIPS 204: Module-Lattice-Based Digital Signature Standard. National Institute of Standards and Technology. https://doi.org/10.6028/NIST.FIPS.204 

- [2] NIST., (2024). FIPS 205: Stateless Hash-Based Digital Signature Standard. National Institute of Standards and Technology. https://doi.org/10.6028/NIST.FIPS.205 

[3] Shor, P. W., (1994). Algorithms for Quantum Computation: Discrete Logarithms and Factoring. Proceedings of the 35th Annual Symposium on Foundations of Computer Science, 124-134. 

[4] Chen, L., Jordan, S., Liu, Y. K., Moody, D., Peralta, R., Perlner, R., Smith-Tone, D., (2016). Report on Post-Quantum Cryptography. NIST Internal Report 8105. https://doi.org/10.6028/NIST.IR.8105 

[5] European Commission., (2021). eIDAS 2.0: European Digital Identity Framework. Official Journal of the European Union. https://digitalstrategy.ec.europa.eu/en/policies/eidas-regulation 

[6] QRL Foundation., (2018). The Quantum Resistant Ledger: A Blockchain Secured by Post-Quantum Cryptography. QRL Technical Whitepaper. https://www.theqrl.org/whitepaper/ 

[7] Bernstein, D. J., Hülsing, A., Kölbl, S., Niederhagen, R., Rijneveld, J., Schwabe, P., (2019). The SPHINCS+ Signature Framework. ACM CCS 2019, 2129-2146. https://doi.org/10.1145/3319535.3363229 

[8] IETF., (2023). Hybrid Post-Quantum Key Encapsulation Methods (PQ/T Hybrid) for Transport Layer Security 1.3. IETF Internet-Draft. https://datatracker.ietf.org/doc/draftietf-tls-hybrid-design/ 

[9] Groth, J., (2016). On the Size of Pairing-Based Non-Interactive Arguments. Advances in Cryptology – EUROCRYPT 2016, 305-326. https://doi.org/10.1007/9783-662-49896-5_11 

[10] Fall, K., (2003). A Delay-Tolerant Network Architecture for Challenged Internets. SIGCOMM 2003, 27-34. https://doi.org/10.1145/863955.863960 

[11] W3C., (2022). Decentralized Identifiers (DIDs) v1.0: Core Architecture, Data Model, and Representations. W3C Recommendation. https://www.w3.org/TR/didcore/ 

[12] NATO., (2024). NATO Quantum Technologies Strategy. North Atlantic Treaty Organization. https://www.nato.int/cps/en/natohq/topics_quantum.htm 

