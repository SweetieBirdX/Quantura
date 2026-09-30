

<!-- Start of picture text -->
= ook ine ee ee Lyy eis<br>Bee PRNOL: a PROJE SUNUMU. +7 ey<br>men a. ee<br><!-- End of picture text -->



<!-- Start of picture text -->
he pase 3 Ze<br><!-- End of picture text -->

**PROJE ADI:  QUANTURA** j Me (je A eat BSpette oh a ay = **TAKIM EĞİTİM SEVİYESİ:  Lisans KONU BAŞLIĞI:  Blokzincir Kriptolojisi / Blokzincir Güvenliği TAKIM ADI:  METUChain Qore TAKIM ID:  951729 BAŞVURU ID:  5075165** 



<!-- Start of picture text -->
7NOFt<br>Shen<br><!-- End of picture text -->

# İÇİNDEKİLER 

**2026 TEKNOFEST Blokzincir Yarışması — QUANTURA Proje Sunum Raporu** 

**<u>1.   Proje Özeti 2.   Takım Tanıtımı ve Organizasyonu 3.   Sorun Tanıtımı ve Çözüm Önerisi — 1  (Kuantum tehdidi + Literatür) 4.   Sorun Tanıtımı ve Çözüm Önerisi — 2  (Mevcut çözümler + QUANTURA yaklaşımı)</u>** 

**<u>5.   Sorun Tanıtımı ve Çözüm Önerisi — 3  (Teknik mimari + Modüller + Metrikler) 6.   Uygulanabilirlik  (Pilot senaryolar + Ticarileşme) 7.   Yaygın Etki ve Sürdürülebilirlik 8.   Proje Planı — İş Kırılım Yapısı (WBS) ve Takvim 9.   Faaliyet 1 — İP-1: Temel Kriptografi Geliştirme 10.  Faaliyet 2 — İP-2: QUANTURA Zinciri Geliştirme 11.  Faaliyet 3 — İP-3 Protokol Modülleri + İP-4 Test ve Pilot</u> 12.Sonuçlar 13.Teşekkürler** 



<!-- Start of picture text -->
TEKNOLOJi<br>MiLLi<br>HAMLESi<br><!-- End of picture text -->

**İÇİNDEKİLER PROJE ÖZETİ TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3 PROJE PLANI FAALİYET 1 SONUÇLAR** |e 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 

















<!-- Start of picture text -->
TAKIMI<br><!-- End of picture text -->







1 

|e 



<!-- Start of picture text -->
> NOF<br>Shaibese<br><!-- End of picture text -->

# PROJE ÖZETİ 



<!-- Start of picture text -->
TEKNOLOJi<br>HAMLESiMiLLi<br><!-- End of picture text -->

##### **QUANTURA Nedir?** 

QUANTURA; mevcut blokzincir ekosistemlerinin dayandığı ECDSA ve RSA algoritmalarının, Shor algoritması çalıştıran bir kuantum bilgisayar tarafından kırılabilir hale gelme tehdidine karşı geliştirilmiş, Türkiye'ye özgü bir post-kuantum Dağıtık Defter Teknolojisi (DLT) protokolüdür. 

##### **Temel Bileşenler** 

●NIST onaylı ML-DSA (Dilithium3, FIPS 204) ve SLH-DSA (SPHINCS+, FIPS 205) post-kuantum imza algoritmaları 

- ●Sıfır Bilgi İspat (ZK-Proof) motoru — Groth16 / PLONK protokolleri, Circom ile devre tasarımı 

●Hyperledger Fabric üzerine inşa edilmiş izinli DLT: PBFT + DTN konsensüs, Tier-1/2/3 node hiyerarşisi 

●Hibrit geçiş katmanı: ECDSA + Dilithium3 eş zamanlı imza — mevcut sistemlerle sıfır kesintili uyum (RFC 8998) ●QUANTURA-ID (kimlik) | QUANTURA-SIGN (belge/sözleşme) | QUANTURA-AUDIT (denetim kaydı) 

**İÇİNDEKİLER** 

**PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

##### **Birincil Kullanım Alanı** 

Savunma sanayii öncelikli; aynı protokol altyapısı üzerinden sağlık, finans ve kamu yönetimi sektörlerine genişletilebilir modüler tasarım. 

##### **Yarışma Kapsamı Uyumu** 

Blokzincir Kriptolojisi ●Blokzincir Güvenliği ●Seçilmiş DLT Uygulama Alanları 

**PROJE PLANI FAALİYET 1 SONUÇLAR** 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 

















<!-- Start of picture text -->
TAKIMI<br><!-- End of picture text -->







2 

|e 



<!-- Start of picture text -->
> NOF<br>Shai<br>PaYDese<br><!-- End of picture text -->

# TAKIM TANITIMI VE ORGANİZASYONU 



<!-- Start of picture text -->
TEKNOLOJi<br>MiLLi<br>HAMLESi<br><!-- End of picture text -->

##### **Danışman** 

Doç. Dr. Oğuz YAYLA — ODTÜ Uygulamalı Matematik Enstitüsü, Kriptografi Anabilim Dalı Başkanı. Uzmanlık alanları: donanım güvenliği, kuantum kriptografi, blokzincir güvenliği, kafes tabanlı imza şemaları ve sayılar kuramı. TÜBİTAK projeleri ve TSE danışmanlığı. 

##### **Ekip Üyeleri** 

- ●Eyüp Efe KARAKOCA — Takım Kaptanı | ODTÜ BÖTE 1. Sınıf | Full-Stack & Akıllı Kontrat Geliştirici, Agentic Sistemler ve DeFi Güvenliği 

- ●Toygun TEZ — Proje Yöneticisi, Fullstack Web3 Dev | ODTÜ İstatistik 2. Sınıf | Blockchain, Data Science, AI ve LLM teknolojileri 

- ●Ömer ALTUNDAĞ — Blockchain Developer | ODTÜ Blockchain Topluluğu aktif üyesi | Akıllı sözleşmeler, web teknolojileri, ZK mühendisliği 

- ●Mehmet Serkan DELİDUMAN — Fullstack Dev, Blockchain Geliştirici | ODTÜ Endüstri Müh. 2. Sınıf | EthCC ve EthGlobal katılımcısı, AI + dApps 

##### **Görev Dağılımı** 

- ●Kriptografi ve Mimari: Eyüp Efe + Oğuz Yayla — Dilithium/SPHINCS+ implementasyonu, ZK devre tasarımı, teknik koordinasyon 

- ●Blokzincir Geliştirme: Toygun + Serkan — Hyperledger Fabric, Go Chaincode, DTN konsensüs modifikasyonu 

- ●Protokol Modülleri ve API: Ömer + Eyüp Efe — QUANTURA-ID, SIGN, AUDIT; REST/gRPC API entegrasyonu 

**İÇİNDEKİLER PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

**PROJE PLANI FAALİYET 1 SONUÇLAR** 

##### **Geçmiş Başarılar** 

- ●ETHGlobal Agentic Hackathon — En İyi Merkeziyetsiz Finansal Yapay Zeka Ajanı Ödülü 



- ●TEKNOFEST 2025 — Blokzincir Yarışması Türkiye 3.sü (METUChain — Savunma sanayii izlenebilirlik sistemi) 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU www.teknofest.org 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 TAKIMI 3 



|e 



<!-- Start of picture text -->
> NOF<br>Shaibese<br>Pn<br><!-- End of picture text -->

# SORUN TANITIMI VE ÇÖZÜM ÖNERISI - 1 



<!-- Start of picture text -->
TEKNOLOJi<br>HAMLESiMiLLi<br><!-- End of picture text -->

##### **1. Sorunun Ayrıntılı Tanıtımı** 

Blokzincir ağları ve dijital altyapıların büyük çoğunluğu güvenliğini ECDSA ve RSA tabanlı şifreleme sistemlerine dayandırmaktadır. Shor algoritması, bir kuantum bilgisayarın bu imzaları polinomsal zamanda kırmasını mümkün kılmaktadır [3]. "Harvest Now, Decrypt Later" (HNDL) saldırısında saldırganlar bugün şifreli verileri kaydedip kuantum bilgisayar geliştikten sonra geriye dönük olarak deşifre edebilmektedir [4]. Gizlilik ömrü onlarca yıl olan savunma sözleşmeleri bu tehdidin birincil hedefidir. 

##### **2. Kanıt — Sorunun Gerçekliği ve Geçerliliği** 

- ●[1] NIST FIPS 204 (2024) — ML-DSA resmi standart olarak yayımlandı: Kuantum tehdidine karşı acil standardizasyon yapıldığının resmi kanıtı. 

- ●[2] NIST FIPS 205 (2024) — SLH-DSA hash tabanlı ikinci PQ algoritma standardı: Farklı matematiksel temele dayalı çeşitlendirme güvencesi. 

- ●[3] Shor, P.W. (1994) — "Algorithms for Quantum Computation": ECDSA ve RSA'yı polinomsal zamanda kıran kuantum algoritmasının matematiksel kanıtı. 

- ●[4] Chen et al. (2016) NIST IR 8105 — HNDL saldırı modeli: Bugün kaydedilen verilerin gelecekte deşifre edilme riski. 

- ●[12] NATO (2024) "NATO Quantum Technologies Strategy" — Üye ülkelere 2025–2030 PQ geçiş zorunluluğu takvimi. 

**İÇİNDEKİLER** 

**PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 

**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

**PROJE PLANI FAALİYET 1** 

##### **3. Literatürde Önerilen Çözümler ve Eksiklikleri** 

●Hyperledger Fabric: Kurumsal DLT sağlar; ancak post-kuantum kriptografi desteği yoktur, ECDSA tabanlı kalmaya devam eder. 

**SONUÇLAR** 

●ESSIF / eIDAS 2.0 [5]: Yalnızca kimlik yönetimi katmanına odaklanır; savunma modülleri ve PQ geçiş planı içermez. 

●QRL (Quantum Resistant Ledger) [6]: PQ odaklı ama halka açık genel amaçlı zincir; izinli mimari ve gizlilik katmanından yoksundur. BOŞLUK: Hiçbir çözüm — PQ kriptografi + izinli DLT + ZK gizlilik + savunma odağı + hibrit geçiş mekanizmalarını tek protokolde birleştirememektedir. QUANTURA bu boşluğu doldurmaktadır. 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 

















<!-- Start of picture text -->
TAKIMI<br><!-- End of picture text -->







4 



# SORUN TANITIMI VE ÇÖZÜM ÖNERISI - 2 



##### **QUANTURA'nın Özgün Yaklaşımı — 4 Temel Fark** 

- ●Hibrit Geçiş Katmanı: Her imzada ECDSA + Dilithium3 eş zamanlı üretilir. RFC 8998 / IETF PQC Hybrid uyumlu — geriye dönük uyumluluk ve sıfır kesinti garantisi. 

- ●Savunma Odaklı İzinli Mimari: SSB →Ana Yükleniciler (ASELSAN, TAI, ROKETSAN) →Alt Yükleniciler üç katmanlı node hiyerarşisi. DTN konsensüs ile elektronik harp uyumluluğu [10]. 

- ●ZK-Proof ile Seçici İfşa: Groth16/PLONK. "Bu personel bu projeye yetkili mi?" sorusu, diğer bilgiler ifşa edilmeksizin yanıtlanır. Need-to-know prensibi dijital katmanda uygulanır [9]. 

- ●Yerli ve Millî Protokol: Kritik altyapıda yabancı yazılım bağımlılığını elimine eder. NATO 2025–2030 PQ takvimi Türkiye'ye ihracat penceresi sunmaktadır [12]. 

|**Çözüm**|**PQ Kriptografi**|**İzinli Mimari**|**ZK Gizlilik**|**Savunma Odağı**|**Hibrit Geçiş**|
|---|---|---|---|---|---|
|**Hyperledger Fabric**|✗||✗|✗|✗|
|ESSIF / eIDAS 2.0|✗|**Kısmi**|✗|✗|✗|
|QRL (Quantum Resistant Ledger)||✗|✗|✗|✗|
|NIST PQC Kılavuzu|**Standart**|—|—|—|—|
|★**QUANTURA**||||||









**İÇİNDEKİLER** 



**PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU** 



**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 





**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 





**PROJE PLANI** 



**FAALİYET 1** 



**SONUÇLAR** 







www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 5 





# SORUN TANITIMI VE ÇÖZÜM ÖNERISI - 3 



###### **4 Katmanlı QUANTURA Mimarisi** 

Katman 0 — Quantum-Safe Core: ML-DSA/Dilithium3 (FIPS 204) + SLH-DSA/SPHINCS+ (FIPS 205) + ZK-Proof motoru (Groth16/PLONK, Circom) Katman 1 — QUANTURA Zinciri: Hyperledger Fabric 2.x | PBFT + DTN konsensüs | Tier-1/2/3 node hiyerarşisi | IPFS + Kyber şifreli depolama Katman 2 — Protokol Modülleri: QUANTURA-ID (W3C DID/VC) | QUANTURA-SIGN (çok taraflı akıllı kontrat, RFC 3161) | QUANTURA-AUDIT (Merkle toplu imzalama) 

Katman 3 — Sektörel Uygulama: Savunma (birincil) | Sağlık | Finans | Kamu Yönetimi 







**İÇİNDEKİLER PROJE ÖZETİ** 



**TAKIM TANITIMI VE ORGANİZASYONU** 



|**Bileşen**|**Teknoloji**|**Hedef Metrik**|**Hedef Değer**|**Karşılaştırma**|
|---|---|---|---|---|
|**İmza Algoritması**|ML-DSA/Dilithium3 (FIPS 204), SLH-DSA (FIPS 205)|Ağ TPS (100 node)|**≥ 1.000 TPS**|HLFabric ~3.500 TPS|
|Anahtar Kapsülleme|CRYSTALS-Kyber / ML-KEM (NIST FIPS 203)|İşlem Gecikmesi|**≤ 500 ms**|Fabric <200 ms|
|DLT Çerçevesi|Hyperledger Fabric 2.x (PBFT + DTN)|Dilithium3 İmzalama|**≤ 2 ms**|ECDSA-256 ~0,1 ms|
|ZK İspat Sistemi|Groth16 / PLONK (Circom devre tasarımı)|Dilithium3 Doğrulama|**≤ 1 ms**|ECDSA-256 ~0,1 ms|
|Kimlik Standardı|W3C DID + Verifiable Credentials|ZK İspat Üretimi|**≤ 3 sn**|Groth16 referans|
|Akıllı Kontrat|Go Chaincode (Fabric), EVM uyumlu katman|ZK İspat Doğrulama|**≤ 50 ms**|Boyuttan bağımsız|
|Şifreli Depolama|IPFS + Kyber şifreli içerik adresleme|Güvenlik Seviyesi|**NIST Seviye 3**|128-bit kuantum eşd.|
|API Katmanı|gRPC + REST, OpenAPI 3.0 uyumlu|Dilithium3 İmza Boyutu|3.293 byte|ECDSA: 64 byte (52×)|



**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 





**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 





**PROJE PLANI FAALİYET 1 SONUÇLAR** 











www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 6 



|@ 



<!-- Start of picture text -->
> NOF<br>ShaiYDese<br><!-- End of picture text -->

## **UYGULANABİLİRLİK** 



<!-- Start of picture text -->
TEKNOLOJi<br>HAMLESiMibLi<br><!-- End of picture text -->

##### **Kısa Vadeli Pilot Senaryolar — Savunma Sanayii** 

###### **Senaryo 1 — Tedarik Zinciri Parça Özgünlüğü** 

Bir insansız hava aracına ait kritik elektronik bileşenin fabrikadan montaj noktasına her el değiştirmesinde QUANTURA-SIGN aracılığıyla Dilithium3 imzalı zincir kaydı oluşturulur. Sahte veya standart dışı parçanın sisteme girişi kriptografik olarak engellenir. **Senaryo 2 — Gizli Belge Erişim Yönetimi** 

Personelin gizlilik dereceli teknik şartnamelere erişimi QUANTURA-ID + ZK-Proof ile yönetilir. Yetki kanıtı merkezi Active Directory'e değil zincire sorulur. QUANTURA-AUDIT üzerinden kimin hangi belgeye eriştiği inkâr edilemez biçimde kayıt altındadır. **Senaryo 3 — Akıllı Kontrat Savunma Sözleşmesi** 

SSB–yüklenici sözleşmesinin teslim koşulları ve ödeme tetikleyicileri QUANTURA-SIGN çok taraflı imza akışına gömülür. Koşul sağlandığında ödeme otomatik tetiklenir; gizli bilgiler ZK ile maskelenerek üçüncü taraflardan korunur. 

##### **Orta Vadeli Genişleme ve Ticarileşme** 

●Sağlık: Türkiye Merkezi Sağlık Bilgi Sistemi entegrasyonu + ilaç tedarik zinciri doğrulama 

●Finans: BDDK/SPK uyumlu denetim kaydı modülü + kripto varlık regülasyon altyapısı desteği 

- ●TRL yol haritası: TRL 3–4 (şimdi) →TRL 5–6 (TEKNOFEST sonrası) →TRL 7–8 hedef (2027) 

- ●İş modeli: Açık kaynak çekirdek (MIT/Apache) + kurumsal destek hizmetleri + SSB/TÜBİTAK BİLGEM + NATO ihracatı 

**İÇİNDEKİLER PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 

**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

**PROJE PLANI FAALİYET 1 SONUÇLAR** 



= TAKIM ADI: METUChain Qore — 2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU TAKIM ID: 951729 BAŞVURU ID: 5075165 TAKIMI 6 www.teknofest.org 



<!-- Start of picture text -->
=<br>ShaiTERN<br>a<br><!-- End of picture text -->

#### **YAYGIN ETKİ VE SÜRDÜRÜLEBİLİRLİK** 



<!-- Start of picture text -->
TEKNOLOI<br>HAMLES!MLL<br><!-- End of picture text -->

###### **Yaygın Etki — Niceliksel Veriler** 

- ●Savunma Sanayii: 1.500+ Türk firması ve 700+ SSB aktif proje kapsayan ekosistemde sistem genelinde kriptografik güvenlik yükseltmesi 

- ●"Harvest Now, Decrypt Later" tehdidine karşı bugünün savunma verilerini koruma — gizlilik ömrü 20–50 yıl olan sözleşmeler için kritik öncelik 

- ●Toplumsal: 80 milyon+ Türk vatandaşının KVKK kapsamındaki kişisel verisi kuantum sonrası güvenceye alınır 

- ●Uluslararası: 32 NATO üyesi ülkeye egemen PQ-DLT ihracatı — Türkiye'yi teknoloji alıcısı değil üreticisi konumuna taşır 

###### **Sürdürülebilirlik — Teknik ve Finansal** 

- ●Modüler algoritma katmanı: NIST'in gelecekteki standart güncellemeleri mevcut altyapıyı bozmadan entegre edilir 

- ●Kısa Vade (0–2 yıl): TÜBİTAK 1501/ARDEB + SAGEB araştırma desteği; SSB pilot proje gelirleri 

- ●Orta Vade (2–5 yıl): Kurumsal entegrasyon sözleşmeleri; Tier-1/2 node lisanslama 

- ●Uzun Vade (5+ yıl): NATO ülkelerine protokol ihracatı; QUANTURA-as-a-Service modeli 

- ●Model: Açık kaynak çekirdek (MIT/Apache) + Kurumsal özellikler ticari lisanslama (Red Hat modeli) 

###### **Risk Analizi** 

|**Risk**|**Olasılık**|**Azaltma Stratejisi**|
|---|---|---|
|NIST standart güncellemesi|**Düşük**|Modüler algoritma katmanı — yeni standart kolayca entegre edilir|
|Dilithium performans darboğazı|**Orta**|Merkle ağacı tabanlı toplu imzalama + asenkron doğrulama|
|Kurumsal benimseme direnci|**Orta**|Hibrit geçiş katmanı — mevcut sistemlerle uyumluluk korunur|
|Nitelikli insan kaynağı|**Orta**|ODTÜ Kriptografi ABD ortaklığı + TÜBİTAK BİLGEM iş birliği|
|Yasal/regülatif belirsizlik|**Düşük**|BDDK, BTK ile erken diyalog; NIST/NATO standart uyumu|



**İÇİNDEKİLER PROJE ÖZETİ TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3 PROJE PLANI FAALİYET 1 SONUÇLAR** |@ 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

> TAKIM ADI: METUChain Qore Te TAKIM ID: 951729 BAŞVURU ID: 5075165 

> TAKIMI 6 



|@ 



<!-- Start of picture text -->
7NO<br>Shaigee<br><!-- End of picture text -->

# PROJE PLANI 



<!-- Start of picture text -->
TEKNOLOJi<br>HAMLESiMibLi<br><!-- End of picture text -->

**İş Kırılım Yapısı (WBS) — 6 Aylık Geliştirme Takvimi** 

|**İş Paketi**|**Alt Faaliyet**|**Ay 1**|**Ay 2**|**Ay 3**|**Ay 4**|**Ay 5**|**Ay 6**|**Durum**|**İÇİNDEKİLER**<br>|
|---|---|---|---|---|---|---|---|---|---|
|**İP-1**<br>**Temel Kriptografi**|Dilithium3 / SPHINCS+ implementasyonu|**●**|**●**|**●**||||**Devam**|**PROJE ÖZETİ**<br>|
||Hibrit imza mekanizması (ECDSA + Dilithium)|**●**|**●**|||||**Devam**|**TAKIM TANITIMI VE**<br>**ORGANİZASYONU**<br>|
||ZK devre tasarımı (Circom, Groth16/PLONK)|**●**|**●**|**●**||||**Devam**|**SORUN TANITIMI VE**<br>|
|**İP-2**<br>**QUANTURA Zinciri**|Hyperledger Fabric + Dilithium entegrasyonu||**●**|**●**|**●**|||**Planlandı**|**ÇÖZÜM ÖNERİSİ- 1**<br>**SORUN TANITIMI VE**<br>**ÖÜ Öİİ**<br>|
||DTN konsensüs modifikasyonu (PBFT + DTN)||**●**|**●**|**●**|||**Planlandı**|**ÇZM NERS- 2**<br>**SORUN TANITIMI VE**<br>|
||Node yetki hiyerarşisi (Tier-1/2/3)||**●**|**●**|**●**|||**Planlandı**|**ÇÖZÜM ÖNERİSİ- 3**<br>|
|**İP-3**<br>**Protokol Modülleri**|QUANTURA-ID (W3C DID/VC, SSI)|||**●**|**●**|**●**|**●**|**Planlandı**|**PROJE PLANI**<br>|
||QUANTURA-SIGN (çok taraflı imza, RFC 3161)|||**●**|**●**|**●**||**Planlandı**|**FAALİYET 1**<br>|
||QUANTURA-AUDIT (Merkle toplu imzalama)|||**●**|**●**|**●**|**●**|**Planlandı**||
|**İP-4**<br>**Test ve Pilot**|Kriptografik doğrulama (NIST vektörleri)||||**●**|**●**|**●**|**Planlandı**|**SONUÇLAR**<br><br>|
||Performans kıyaslama (TPS ≥1.000, ≤500 ms)||||**●**|**●**|**●**|**Planlandı**||
||Savunma pilot senaryosu (Senaryo 1–3 demo)|||||**●**|**●**|**Planlandı**||





2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU www.teknofest.org 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 

















<!-- Start of picture text -->
TAKIMI<br><!-- End of picture text -->







7 

|@ 



<!-- Start of picture text -->
aS,<br>TERN<br><!-- End of picture text -->

### **FAALİYET 1 — İP-1: TEMEL KRİPTOGRAFİ GELİŞTİRME** 



<!-- Start of picture text -->
oy<br>HAMLES!<br><!-- End of picture text -->

##### **1.1 Dilithium3 / SPHINCS+ İmplementasyonu — Devam Ediyor (Ay 1 → 3)** 

NIST FIPS 204 ve 205 referans implementasyonları incelendi. Rust programlama dilinde Dilithium3 parametreleriyle (k=6, l=5) key generation, sign ve verify API'leri prototip aşamasında geliştirildi. NIST PQCrypto test vektörleriyle doğrulama sürmektedir. SPHINCS+-SHA2-192 parametre seti için prototipleme başlatıldı. 

**İÇİNDEKİLER PROJE ÖZETİ** 

Tamamlanan: FIPS 204 analizi, Dilithium3 prototipi.  Devam eden: Test vektörü doğrulama, SPHINCS+ implementasyonu. 

##### **1.2 Hibrit İmza Mekanizması — Devam Ediyor (Ay 1 → 2)** 

ECDSA-256 ve Dilithium3 imzasını aynı işlemde eş zamanlı üretebilen çift imza modülü tasarlandı ve prototiplendi. RFC 8998 çerçevesine uygun birleşik mesaj formatı tanımlandı. Hyperledger Fabric entegrasyon test senaryoları hazırlandı. Tamamlanan: Çift imza modülü tasarımı ve prototipi.  Devam eden: Fabric entegrasyon testleri. 

##### **1.3 ZK Devre Tasarımı (Circom) — Devam Ediyor (Ay 1 → 3)** 

Groth16 ispat sistemi için Circom dili ile kimlik doğrulama ve yetki kanıtlama devreleri taslak olarak tasarlandı. snarkjs ile proof generation referans ölçümleri alındı: Groth16 ≈2–4 sn (referans CPU). PLONK protokolünün evrensel yapısı ve güncelleme kolaylığı avantajları analiz edildi. 

Tamamlanan: Kimlik doğrulama devre tasarımı, Groth16 referans ölçümleri.  Devam eden: Yetki kanıtlama devresi, PLONK analizi. 

Kullanılan kaynaklar: CRYSTALS-Dilithium GitHub (PQClean), SPHINCS+ referans impl., snarkjs, Circom. 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 

**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

**PROJE PLANI FAALİYET 1** 

**SONUÇLAR** 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 8 



|@ 



<!-- Start of picture text -->
aS,<br>TERN<br><!-- End of picture text -->

### **FAALİYET 2 — İP-2: QUANTURA ZİNCİRİ GELİŞTİRME** 



<!-- Start of picture text -->
oy<br>HAMLES!<br><!-- End of picture text -->

##### **2.1 Hyperledger Fabric Kurulumu ve Modifikasyonu — Planlandı (Ay 2 → 4)** 

Hyperledger Fabric 2.x test ortamı Docker Compose ile yapılandırılacak. Fabric'in varsayılan ECDSA imzalama modülü İP-1'de geliştirilen hibrit imza modülüyle değiştirilecek; MSP katmanında özel sertifika uzantısı tanımlanacak. Go Chaincode ile QUANTURASIGN mantığına uygun ilk akıllı kontrat şablonları oluşturulacak. 

**İÇİNDEKİLER PROJE ÖZETİ** 

Yapılacaklar: Fabric ağ kurulumu, Dilithium MSP entegrasyonu, ilk Chaincode prototipi. 

##### **2.2 DTN Konsensüs Modifikasyonu — Planlandı (Ay 2 → 4)** 

PBFT konsensüs katmanına Delay-Tolerant Network (DTN) desteği eklenecek [10]. Elektronik harp ortamındaki kesintili bağlantı senaryolarında asenkron mesaj kuyruğu yapısı tasarlanacak. Düğüm başarısızlık oranı %33'e kadar çeşitli ağ bozunma koşullarında konsensüse ulaşma süresi test edilecek. 

Yapılacaklar: DTN mesaj kuyruğu, PBFT + DTN entegrasyon testleri, Bizans hata toleransı sınır testleri. 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 

**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

##### **2.3 Node Yetki Hiyerarşisi — Planlandı (Ay 2 → 4)** 

Tier-1 (SSB/Devlet — tam yetkili, blok onaylama), Tier-2 (ASELSAN, TAI, ROKETSAN, Sağlık Bakanlığı — sektörel yetki), Tier-3 (alt yükleniciler, hastaneler — sınırlı okuma/yazma) yapısında sertifika tabanlı kimlik ve erişim yönetimi implemente edilecek. Her tier seviyesine özel Fabric endorsement policy tanımlanacak. 

**PROJE PLANI** 

**FAALİYET 1** 

Yapılacaklar: Sertifika hiyerarşisi, Fabric endorsement policy yapılandırması, tier geçiş mekanizmaları. 

**SONUÇLAR** 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 8 



|@ 



<!-- Start of picture text -->
aS,<br>TERN<br><!-- End of picture text -->

##### **FAALİYET 3 — İP-3: PROTOKOL MODÜLLERİ  |  İP-4: TEST VE PİLOT** 



<!-- Start of picture text -->
oy<br>HAMLES!<br><!-- End of picture text -->

###### **İP-3.1 — QUANTURA-ID (Ay 3 → 6)  — Planlandı** 

W3C DID/VC standardına uygun altyapı kurulacak. Dilithium3 tabanlı anahtar çifti üretimi ve DID doküman oluşturma + çözme mekanizması implemente edilecek. Seçici kimlik ifşası için ZK devre entegrasyonu — bir mühendis yalnızca ilgili sertifikasını sunabilecek. 

###### **İP-3.2 — QUANTURA-SIGN (Ay 3 → 5)  — Planlandı** 

Go Chaincode ile çok taraflı imza akış motoru tasarlanacak. RFC 3161 uyumlu zaman damgası entegrasyonu — belgenin imzalanma anı kriptografik olarak kanıtlanabilir. SSB iş akışını simüle eden demo senaryo (SSB onayı →hukuk birimi →yüklenici →muhasebe sıralı akışı) geliştirilecek. 

**İP-3.3 — QUANTURA-AUDIT (Ay 3 → 6)  — Planlandı** Değiştirilemez denetim kaydı şeması Go Chaincode ile implemente edilecek. Yüksek hacimli log verisi için Merkle ağacı tabanlı toplu imzalama optimizasyonu uygulanacak. Savunmada iç tehdit tespiti ve sağlıkta KVKK uyumluluk senaryoları test edilecek. 

- **İP-4 — Test, Entegrasyon ve Savunma Pilot (Ay 4 → 6)  — Planlandı** ●Kriptografik Doğrulama: NIST PQCrypto test vektörleriyle Dilithium3 doğruluk testi; ZK devre ses/tamlık/sıfır bilgi biçimsel doğrulaması. 

- ●Performans Kıyaslama: 100 node permissioned ağda TPS ≥1.000 ve gecikme ≤500 ms ölçümleri; Dilithium3 vs ECDSA imzalama süresi karşılaştırması. 

- ●Güvenlik Analizi: Grover saldırısına karşı simetrik anahtar uzunluk analizi; PBFT Bizans hata toleransı sınır testleri. 

- ●Savunma Pilot Demo: Senaryo 1 (tedarik zinciri), Senaryo 2 (gizli belge erişim yönetimi), Senaryo 3 (akıllı kontrat sözleşme otomasyonu) uygulama demoları. 

**İÇİNDEKİLER PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 

**PROJE PLANI** 

**FAALİYET 1** 

**SONUÇLAR** 



2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU www.teknofest.org 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 8 





# SONUÇLAR 



###### **Genel Değerlendirme** 

QUANTURA; NIST 2024 onaylı standartları savunma odaklı izinli DLT mimarisine entegre eden, gizlilik güvenceli ve egemen bir post-kuantum protokoldür. Ön değerlendirme raporundan bu yana mimari kararlar somutlaşmış, teknik seçimler standartlarla desteklenmiştir. 

###### **Tamamlanan Çalışmalar** 

- ●Dilithium3 (NIST FIPS 204) ve SPHINCS+ (FIPS 205) implementasyon prototipi geliştirildi 

- ●RFC 8998 uyumlu ECDSA + Dilithium3 hibrit imza modülü tasarlandı ve prototiplendi 

- ●4 Katmanlı QUANTURA mimarisi ve teknik yığın kararları kesinleştirildi 

- ●ZK kimlik doğrulama devre taslağı (Circom, Groth16) tamamlandı; referans ölçümler alındı 

- ●3 savunma pilot senaryosu tanımı ve spesifikasyonu hazırlandı 

- ●12 kaynaklı literatür taraması tamamlandı (NIST / NATO / W3C / IETF / IEEE) 







**İÇİNDEKİLER** 



**PROJE ÖZETİ** 

**TAKIM TANITIMI VE ORGANİZASYONU** 



**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 1 SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 2** 





###### **İş Paketleri Durum Özeti** 

|**İş Paketi**|**Kapsam**|**Durum**|**İlerleme**|
|---|---|---|---|
|**İP-1: Temel Kriptografi**|Dilithium3 + SPHINCS+ impl., Hibrit imza, ZK devre tasarımı|**Devam Ediyor**|~%40 tamamlandı|
|**İP-2: QUANTURA Zinciri**|Hyperledger Fabric, DTN konsensüs, Node hiyerarşisi|**Planlandı**|~%10 (tasarım)|
|**İP-3: Protokol Modülleri**|QUANTURA-ID, QUANTURA-SIGN, QUANTURA-AUDIT|**Planlandı**|Şema tanımlandı|
|**İP-4: Test ve Pilot**|Kriptografi testleri, Performans ölçümü, Savunma pilot|**Planlandı**|Vektörler hazır|



**SORUN TANITIMI VE ÇÖZÜM ÖNERİSİ- 3** 





**PROJE PLANI** 



**FAALİYET 1** 



**SONUÇLAR** 







2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU www.teknofest.org 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 9 





<!-- Start of picture text -->
-<br><!-- End of picture text -->

# TEŞEKKÜRLER 



<!-- Start of picture text -->
MiLLi<br><!-- End of picture text -->

**"Kuantum bilgisayarlar henüz kritik altyapıları kırmaya hazır olmayabilir ancak veriler bugün toplanıyor. QUANTURA, bu tehdide karşı bugünden koruyan yerli ve millî protokoldür."** 



www.teknofest.org 

2026 TEKNOFEST BLOKZİNCİR YARIŞMASI PROJE SUNUM ŞABLONU 

TAKIM ADI: METUChain Qore TAKIM ID: 951729 BAŞVURU ID: 5075165 TAKIMI 12 



