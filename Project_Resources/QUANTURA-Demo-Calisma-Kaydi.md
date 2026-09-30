# QUANTURA Demo — Çalışma Kaydı

## 30 Eylül 2026 · P8 yayın hazırlığı ve GitHub bağlantısı

**Talimat:** 20 dakika içinde deploy hazırlığı; Vercel seçimi; ardından https://github.com/SweetieBirdX/Quantura.git reposuna yükleme.

**Hazırlık sonucu:** Vercel root `web`, framework Vite, install `npm ci --include=dev`, build `npm run build`, output `dist`; ortam değişkeni gerekmez. `web/vercel.json` alt uygulama rotalarını index.html'e yönlendirir; assets 404'leri HTML'e dönüştürmez. Node engine, doğrulanmış 22 ailesinde kalacak şekilde package.json ve lockfile'da `^22.13.0` yapıldı; bağımlılık sürümleri ve iş verisi şeması değişmedi. `.vercelignore` ve kök ignore kuralları güncellendi. Yayın ve sunum adımları `web/DEPLOY.md` içindedir.

**Doğrulama:** Ayrı `.deploy-check/p8-vercel-20260930` klasörüne yalnız kaynak/config/test dosyaları kopyalandı; node_modules taşınmadı. İlk npm-cache erişim engelinden sonra izinli temiz `npm ci --include=dev --no-audit --no-fund` 476 paket kurdu. Node 22.16.0/npm 10.9.2 ile `npm run check` Exit 0 (140 test, tip/lint), `npm run build` Exit 0. Kaynak ve temiz kopyanın lockfile SHA-256 değeri aynı: `C81AC03D5075C7136119B7E7CC62CDB52C5AA8A9F75D1584914FD83595403325`. Linux x64 Rolldown/Tailwind bağları lockfile'da mevcut; Linux makinede ayrıca çalıştırılmadı.

**Tarayıcı:** Ayrı 4178 üretim preview'da doğrudan v1.0 belge URL'si açıldı; erişim/bütünlük sonrası yenileme kayıtları korudu. Ece gönderimi tx:6 / #1 blokta tamamlandı ve ağ-bağlantılı belge yeniden açıldı. P7'nin aynı uygulama kaynaklarıyla yapılmış tam senaryo/reset testleri geçerlidir; bu tur Playwright CLI E2E çalıştırılmadı.

**Git:** Uzak repo dal listesi boş çıktı; mevcut uzak dosya üzerine yazma gerekmiyor. Yerel repo main dalıyla başlatıldı; origin kullanıcının verdiği adrese ayarlandı. İlk commit/push sonucu son devir notunda kaydedilecek. Node_modules, dist, env, .deploy-check, release ve .vercel Git dışında kalır.

**Kalan:** Vercel'de SweetieBirdX/Quantura reposunu import etmek, Root Directory `web` seçmek ve canlı HTTPS URL'sinde açılış/alt rota/erişim kontrolü. Canlı URL oluşmadığından P8'in yayın kabulü tamamlandı sayılmaz. GitHub yüklemesi Vercel yayını değildir.

## 30 Eylül 2026 · P7 · Tamamlandı ve doğrulandı

**Talimat:** “p7 ile devam et”.

**Sonuç:** **P1–P7 tamam; toplam 8 paketin 7'si bitti. Sıradaki P8.** Sunum ayarları, tam ekran, metin büyütme, hareket azaltma, dar ekran ve klavye/odak düzenlemeleri uygulandı. Mevcut tasarım ve iş akışı korundu. Ana 5173 ilerlemesine işlem uygulanmadı; testler ayrı 5177 tarayıcı kaydında yapıldı.

### Uygulanan kapsam

- Üst çubuğa “Sunum ayarları” ve “Tam ekran” eklendi. %100/%125/%150/%200 metin seçenekleri ve “Hareketleri azalt” tercihi açık oturumda korunur. Yenileme/reset varsayılanlara döner; iş kayıtları ayrı kalır.
- Tam ekran gerçek tarayıcı durumundan beslenir; destek/izin hataları yakalanır ve tekrar deneme mümkündür. Escape açık pencere veya profil listesini öncelikle kapatır; ardından tam ekrandan çıkar. Tarayıcıdaki ilk Escape provasında çıkan sorun düzeltilip üretim çıktısında yeniden doğrulandı.
- Ortak renkler portal pencerelerini de kapsayacak şekilde kök temada toplandı. Küçük yazılar büyütüldü, metin ölçüleri rem'e taşındı. Büyük metinde tek sütun; dar ekranda sarılan etiketler ve yeniden düzenlenen kayıt çubuğu kullanılır. 1366 genişlikte ağ tek sütun, 1920'de iki sütundur. SVG metni iyileştirildi.
- Rota yüklenirken gezinme alanı ve üst kontroller görünür kalır. Sayfa/sürüm değişiminde odak ana içeriğe gider; denetim filtresinde yazarken odak korunur. Sıfırlama penceresi vazgeçme/Escape sonrasında odağı açan düğmeye döndürür. Tablo ve ağ alanları klavyeyle yatay kaydırılabilir.
- Geçişler 0,16 saniye; reduced motion etkinse hareket kapalıdır. İşlem fazları, kesinleşme ve kaydetme animasyondan bağımsız kalır. Domain motoru, kalıcı şema v4, katalog ve bağımlılıklar değişmedi.

### Gerçek doğrulamalar

| Kontrol | Sonuç |
|---|---|
| `npm.cmd run check` | Exit 0; app/node/test TypeScript, sıfır uyarılı lint, 9 dosyada 140 test. |
| Yeni beş test | Geçerli/geçersiz metin ölçeği, rol/senaryoda tercih korunması ve reset; fullscreen destek yokluğu, giriş reddi/yeniden deneme, çıkış reddi ve Escape sonrası tekrar giriş yönü. |
| Üretim derlemesi | Son CSS dahil `npm.cmd exec vite -- build` Exit 0. Fontlar ve lazy sayfa parçaları yerel dist/assets içinde oluştu. |
| 1366×768 | Beş ana ekran ayrı ayrı açıldı; yatay sayfa taşması yok, rota odağı main-content. Son ağ şeması 974 piksel alana tamamen sığdı. |
| 1920×1080 | Parti akışı ve ağ görünümü kontrol edildi; sayfa taşması yok, ağ ve seçili işlem yan yana. |
| Dar ekran / %200 | 320 ve 375 piksel görünüm; genel bakış, ID, SIGN, denetim, ağ, belge, parti ve tamamlanmış sözleşme kontrol edildi. Son sürümde 375/%200 beş ana ekran için scrollWidth = clientWidth = 360; 320 belge/parti kontrolünde 305. Tablo/SVG gerektiğinde kendi bölgesinde kayar. |
| Klavye ve pencere | Sunum penceresinde Tab son kontrolden ilk kontrole döndü; Escape odağı “Sunum ayarları”na döndürdü. Profil listesi ArrowDown ile açıldı, Mert Enter ile seçildi. Skip link klavyeden ana içeriğe geçti. Reset penceresinde Escape odağı “Demoyu sıfırla”ya döndürdü. |
| Tam ekran | Üretim preview'da giriş “Tam ekrandan çık”/pressed durumunu gösterdi. Tam ekranda ayar penceresi açıldı; ilk Escape yalnız pencereyi kapattı, sonraki Escape normal görünümü getirdi. Destek ve izin hataları birim testinde sınandı; tarayıcı izinleri yapay olarak değiştirilmedi. |
| Reduced motion | Manuel tercih açıkken validating aşamasındaki iki ağ yolunun animationName değeri `none`; kayıt ilerledi ve tamamlandı. CSS ve Motion aynı tercihe bağlandı. |
| Pending rol/gezinme | Ece gönderimi orderer kesintisinde tx:6 ile bekledi. Mert profiline geçildi; ağda sahibi hâlâ Ece idi. Bağlantı açılınca açık devam gerekti; aynı işlem #1 blokta kesinleşti. Sonraki kurum onayı/teslim işlemleri sırasında sayfa geçişleri de tamamlanmayı bozmadı. |
| Bitiş (T33) | Üç kurum adımı sonrası üretim, kalite, sevkiyat, fiziksel teslim ve imzalı kabul tamamlandı. Sözleşme 3/3 koşul, 10 modül, tamamlanmış iş emri, Mert'in kabulü ve #8 ortak kayda bağlı otomatik tetikleme sonucunu gösterdi. Kaliteden itibaren üretim preview kullanıldı. |
| Reset (T33) | Tamamlanan akıştan reset: Ece, Belge ve Yetki, %100, iki hazır belge ve sıfır onaylı şartnameye dönüş. Ayrı bir yeni gönderim sürerken de reset yapıldı. Sonraki kontrollerde eski callback kayıt üretmedi: ağda işlem/blok yok, denetimde 0 olay. |
| Runtime / varlık (T32) | Son test sekmesinde console error listesi boş; gözlenen asset 404 veya hata ekranı yok. Dev modunda manuel reduced motion açılışına ait tek bilgilendirici Motion uyarısı var; üretim akışında yeni hata/uyarı yok. Kaynaklarda harici fetch/WebSocket/URL bağımlılığı bulunmadı; Geist fontları yerel. |
| Ana demo | Son salt okuma: 5173 genel bakış Ece profili, 4 belge, 1 onaylı şartname, teslim kabulü tamam, koşullar sağlandı/tetikleme oluştu. Bu kayıt sıfırlanmadı. |

İlk tam test akışının oturum kimliği `95f8b16d-8cfd-4817-b898-20271d8433c6`; yukarıdaki tx/blok değerleri yalnız 5177 kaydına aittir. Test sekmesi ve 5177 sunucusu kapatıldı. Geçici viewport ayarı kaldırıldı; ana 5173 sekmesi ve geliştirme sunucusu açık bırakıldı.

### Dosyalar ve sınırlar

Yeni: `web/src/components/shared/presentation-controls.tsx`, `web/src/app/presentation-preferences.tsx`, `web/src/lib/fullscreen.ts`, `web/src/styles/presentation.css`, `web/tests/unit/presentation.test.ts`. Bağlantılar: main, app-shell/router, presentation store, session-controls, document-list, network-diagram ve mevcut özel CSS dosyaları.

README, Güncel Plan ve Senaryo, Kodlama Planı ve Teknik Rehber **1.8 / bölüm 1.7** güncellendi. P7 kabul kutusu işaretlendi. Paket/import eşlemesi rehberde; paket/lockfile ve persisted şema değişmedi. Dosyalar diske kaydedildi; Git commit veya yayın yapılmadı.

**Test sınırı:** Bu tur yerel tarayıcı provasıdır. %200 uygulama metin ölçeği sınandı; tarayıcı araç çubuğu zoom'u veya OS erişilebilirlik ayarı değiştirilmedi. Ekran okuyucu denetimi, başka bilgisayarda deneme, nicel FPS/açılış performansı ölçümü, temiz npm ci, Playwright CLI E2E ve gerçek yayın yapılmadı. Görsel testler performans veya erişilebilirlik sertifikası olarak sunulmaz.

**Sıradaki somut iş: P8.** Temiz kurulum/lockfile doğrulaması, üretim çıktısında kritik senaryoların son provası, hosting/SPA fallback ve erişim kararları; ardından yetkilendirilmiş yayının gerçek URL'den temiz tarayıcı ve hedef sunum cihazında doğrulanması.

![1366×768 genel bakış ve sunum kontrolleri](screenshots/p7-overview-1366.png)

Diğer görsel kayıtlar: [1920 ağ görünümü](screenshots/p7-network-1920.png), [320 piksel parti](screenshots/p7-mobile-320.png), [%200 metin / 375 piksel](screenshots/p7-text-200.png).

## 30 Eylül 2026 · P6 kapanışı · Tamamlandı ve doğrulandı

**Talimat:** Kullanıcı, ayrı test oturumundaki yetki iptali ve yedek profille devam kontrolü açıklandıktan sonra “tamam testlerininyap sonra olması gerken haliyle finali gerçekleştir” diyerek testi tamamlamayı onayladı.

**Sonuç:** P6'nın açık T17 tarayıcı kontrolü tamamlandı. **P1–P6 tamam; toplam 8 paketin 6'sı bitti. Sıradaki P7, ardından P8.** Aşağıdaki ilk P6 kaydındaki açık onay/test durumu tarihîdir; bu kapanış kaydı onu günceller. Ek uygulama kodu değişikliği gerekmedi.

### Son doğrulama

| Kontrol | Sonuç |
|---|---|
| `npm.cmd run check` | Exit 0; app/node/test TypeScript denetimleri, sıfır uyarılı lint, 8 dosyada 135 test tekrar geçti. |
| `npm.cmd exec vite -- build` | Exit 0; mevcut son kaynaklarla üretim çıktısı oluşturuldu. |
| Ayrı test verisini sürdürme | 4175 üretim ön izlemesi açıldı; eski oturumun iki bekleyen işlemi korundu. Başlangıç verisi enjekte edilmedi ve sıfırlama yapılmadı. |
| İptalin kesinleşmesi | Selin profilinde bekleyen iptale açık devam verildi. Ece'nin yetkisi iptal edildi; gerekçe “Görev devri nedeniyle proje erişimi sonlandırıldı.” ve karar sahibi Selin korundu. İptal `tx:10`, ortak kayıt #1. |
| Eski gönderimin reddi | Vektor bağlantısı açıldı; açılış kendiliğinden sonuç üretmedi. Ece'nin `tx:9` gönderimi devam ettirilince “Bu işlem için kullanılan yetki iptal edilmiş.” nedeniyle reddedildi. İşleme blok oluşmadı; şartname taslakta kaldı. |
| Erişim engeli | Ece profiline dönüldüğünde belge içeriği kapalıydı ve DOM'da belge article'ı yoktu. Yeni erişim denemesi de reddedildi. Eski imza ve reddedilen işlem geçmişte korundu. |
| Yedek profil | “Can Aydın profiline geç” ile kendi erişim doğrulaması istendi; öncesinde gönderim kapalıydı. Can erişim/bütünlük kontrollerini yapıp kendi imzasıyla yeni gönderim başlattı. Gönderim ortak kayıt #2'de kesinleşti; şartname ana yüklenici onayı bekliyor durumuna geçti. Zaman çizelgesi Can'ı gösterdi; Ece'nin eski reddi ayrı kaldı. |
| Yenileme | Sayfa yenilenince başlangıç profili Ece'ye döndü; iptal nedeniyle içerik açılmadı. Can'ın #2 gönderimi, Ece'nin reddi ve eski imzaları korundu. |
| Denetim ve kayıt bağı | Yetkinin denetim bağlantısı ilgili tek iptal olayını açtı. Selin/gerekçe/`tx:10`/#1 blok eşleşti. Kayıt bütünlüğü doğrulaması başarılı; tek olayın yaprak/kök referansı `leaf:c7721a33`. “İlgili yetki kaydı” bağlantısı doğru iptal edilmiş Ece kaydına döndü. |
| Console | Bu son test sekmesinin error/warn listesi boş. |
| Ana demo | 5173 genel bakış salt okunarak kontrol edildi: 4 belge, 1 onaylı şartname, teslim kabul edildi ve sözleşme koşulları sağlandı/tetikleme kaydı oluştu. Ana Ece profili ve mevcut ilerleme korundu. |

Test oturumu: `4a40fa72-7093-4855-9216-0d89e2cdab04`. Buradaki kimlikler yalnız ayrı 4175 tarayıcı kaydına aittir. Test sekmesi ve geçici 4175 sunucusu kapatıldı. Kullanıcının 5173 genel bakış sekmesi ve geliştirme sunucusu açık bırakıldı; testte iptal edilen yetki ana demoya taşınmadı.

README, Güncel Plan ve Senaryo, Kodlama Planı ve Teknik Rehber 1.7 güncel P6 tamamlanma durumuyla tutarlı hâle getirildi. P6 kabul kutusu işaretlendi. Kaynaklar ve kayıtlar diske yazıldı; Git commit/yayın yapılmadı.

**Test sınırı:** Son tur T17'nin açık kalan UI adımı, yenileme ve denetim bağını kapattı. Önceki revizyon/ret/v1.2 tarayıcı sonuçları geçerlidir. Playwright CLI E2E, yeni cihaz/ekran/erişilebilirlik provası veya yayın bu turda yapılmadı; P7/P8 planında durur.

**Sıradaki somut iş: P7.** Görsel tutarlılık, iki masaüstü boyutu/dar ekran, %200 okunabilirlik, klavye/odak, reduced motion, fullscreen ve sunum akıcılığı. P8 temiz kurulum, son senaryo provası ve yayın olarak kalır.

![İptal edilen profilin içerik erişimi engellendi; yedek profile dönüş sunuluyor](screenshots/p6-revoked-access.png)

## 30 Eylül 2026 · P6 · Kodlar uygulandı; son tarayıcı adımı açık

**Talimat:** “tamam şimdi p6'ya geçelim”.

**Çıktı:** Gerekçeli revizyon/ret, yeni sürüm ve sürüm geçmişi, otoritenin yetki yönetimi, erişim engelinden geçerli profile dönüş eklendi. Tip/lint, 135 otomatik test ve üretim derlemesi geçti. P6 kabulü tamamen kapatılmadı: T17'nin iptali kesinleştirme ve yedek profille devam adımı tarayıcı aracının açık onay istemesi nedeniyle bekliyor. P7–P8 başlamadı; toplam sekiz paket var. Önceki kayıtların durumları tarihîdir.

### Uygulanan kapsam

- Ana yüklenici ve otorite, kendi inceleme aşamasında 3–400 karakter gerekçeyle revizyon veya ret kararı verebilir. Form mevcut komut/yetki/erişim/rezervasyon kontrollerini kullanır. Boş gerekçe ve devam eden işlem yeni kararı engeller.
- Ret/revizyon ortak kayda eklenince o sürümün onay yolu durur. Zaman çizelgesi kararı ve gerekçeyi gösterir; durdurulmuş aşamalar onaylanmış görünmez.
- Alt yüklenici güncel durmuş sürümden v1.1, sonraki döngüde v1.2 oluşturabilir. Geçmiş içerik, imzalar ve kararlar korunur. Yeni sürüm eski erişimi, bütünlük sonucunu veya kurum onaylarını devralmaz. Üretim yeni onaylı sürümü esas alır.
- Sürüm bağlantıları geçmişi açar. Tarihî URL eski sürümde kalır; sürümsüz URL yeni adayı izler. Belgeyi hedefleyen yeni sürüm işlemi de belge ayrıntısında izlenir. Bekleyen iş kartı yetkili mühendise revizyon hazırlama adımını gösterir.
- ID ekranında otorite hedef yetki ve gerekçe seçerek iptal başlatabilir. Kesinti sırasında “İptal işlemi bekliyor” ve henüz aktif yetki ayrı gösterilir. İptal ayrıntısı gerekçe, karar sahibi, blok ve bu yetkiyle başlatılmış bekleyen iş bağlantılarını içerir. İlgili yetki URL'si denetimden açılır; kayıt görünürlüğü mevcut yetki/kendi kaydı kapsamındadır.
- Erişimi engellenen profil için geçerli profile geçiş sunulur. İptal edilen mühendis için aynı kurumun yedek profili Can önerilir; yeni profil kendi erişimini doğrular. Kullanılabilir alternatif yoksa sıfırlama yolu açıklanır. Onay için iptal edilmiş profil önerilmez.
- Şema v4, katalog k17-v1, mevcut 15 komut ve kalıcılık korunur. Yeni paket, lockfile, dış servis, gerçek auth/DB/blockchain veya kriptografi eklenmedi. Teknik rehber 1.7 / bölüm 1.6, iki plan ve README güncellendi; eski kaynak raporları değişmedi. README'deki artık geçersiz v3 güncel durum satırı kaldırıldı.

### Dosyalar

Yeni: `web/src/domain/recovery-selectors.ts`, `web/src/features/workflow/{revision-panel,review-decision-form}.tsx`, `web/src/features/identity/credential-management.tsx`, `web/src/components/shared/access-recovery.tsx`, `web/src/styles/recovery-flow.css`, `web/tests/unit/recovery.test.ts`.

Bağlanan mevcut dosyalar: document/identity sayfaları, signature-panel, approval-timeline, document-selectors, pending-work, record-routes, styles/index.css ve runtime entegrasyon testleri. Mevcut domain komut motoru yeniden yazılmadı.

### Doğrulamalar

| Kontrol | Gerçek sonuç |
|---|---|
| `npm.cmd run check` | Son kodla Exit 0; app/node/test tipleri, sıfır uyarılı lint; sekiz dosyada 135 test. Önceki 120 teste 15 anlamlı senaryo eklendi. |
| `npm.cmd exec vite -- build` | Son kodla Exit 0; üretim çıktısı oluştu. |
| Revizyon/ret testleri | Ana yüklenici/otorite × revizyon/ret dört kombinasyonu; v1.1 için yeni erişim, doğrulama, imza ve iki onay; yeni sürüm dayanağıyla üretimden tek triggered kaydına tam dönüş. Eski karar ve kanıt bağları geçerli. |
| Gerekçe ve tekrar | Trim, boş/kısa/401 karakter gerekçe reddi, pending tekrarında tek yeni sürüm, yeniden ret sonrası v1.2, eski adaydan yeni sürüm engeli. |
| T17/yetki testleri | Bekleyen Ece gönderimiyle bağımsız iptal; eski erişimin kapanması; devamda CREDENTIAL_REVOKED; eski imza/aktörün korunması; Can'ın yeni erişim/imzasıyla gönderimi. Beş yetkisiz profilin iptal komutu reddi. |
| Runtime/reload | Pending CREATE_REVISION kaydı yenilenir; kendi kendine sonuçlanmaz. Profil Can'a değişse de başlatan Ece korunur; açık devam tek v1.1 oluşturur ve eski erişimi devralmaz. |
| Önceki olumsuz kurallar | Tampered/original, dört geçersiz/eksik imza, teslim reddi/düzeltme, peer/orderer kesintisi, tam kesintide iptal, geçersiz sürüm, kaynak rezervasyonu testleri tekrar geçti. |
| Tarayıcı 4175: içerik/imza | Değiştirilmiş örnekte bütünlük başarısız, gönderim kapalı; orijinale dönüşte yeniden doğrulama gerekli. Eksik ML-DSA gönderimi reddedildi; geçerli örnekle yeniden başlatılabildi. |
| Tarayıcı 4175: ağ/iptal beklemesi | Vektor kesintisinde Ece gönderimi bekledi. Selin profiliyle orderer kesintisinde iptal başlatıldı; iptal kesinleşmedi, yetki aktif kaldı. Orderer geri açılınca işlem kendiliğinden bitmedi. İptali devam ettirme aşağıdaki araç engelinde kaldı. |
| Tarayıcı 4176: revizyon zinciri | Boş gerekçe düğmeleri kapalı. v1.0 Mert revizyon kararı → v1.1 yeni doğrulama/gönderim → Mert onayı → Selin gerekçeli ret → v1.2 yeni doğrulama ve iki kurum onayı. v1.2 #10 blokla yürürlüğe girdi; v1.0/v1.1 geçmişi ve gerekçeleri korundu. |
| Tarayıcı: yenileme/erişim | Yenilemede üç sürüm ve v1.1 ret kararı korundu. Misafir profilinde article bulunmadı; erişim denemesi gerekçeyle reddedildi. Can'a açık geçişte yeni erişim gerekti; doğrulamadan sonra belge açıldı. |
| Tarayıcı: yanlış sürüm | Şartname URL'sinde sözleşme sürümü istendiğinde “Belge veya sürüm bulunamadı” gösterildi; yanlış belge içeriği açılmadı. |
| Tarayıcı: üretim dayanağı | Onaylı sürümün iş emri bağlantısı PARTİ-017'yi açtı; iş emri üretime hazır, miktar 10/0 ve dayanak şartname v1.2 olarak gösterildi. |
| Console | 4176 revizyon turu ve son kontrolünde error/warn listesi boş. |

**Açık T17 tarayıcı adımı:** Otomatik onay incelemesi, 4175 üzerindeki kurmaca Ece yetkisinin iptal işlemini tamamlayan “İşleme devam et” eylemini reddetti. Belirttiği gerekçe bu özel iptal için açık kullanıcı onayı bulunmamasıydı. Kod incelemesi bunun yalnız yerel demo verisi olduğunu doğrulasa da ret başka yöntemle aşılmadı. Kullanıcıya kapsamı belirtilerek soruldu; “ne fark ediyor bu testlerde?” yanıtına testin amacı ve ana 5173 verisinden ayrı olduğu açıklandı. Bu yanıt onay sayılmadı. İptalin kesinleşmesi, eski Ece işleminin reddi ve iptal dalından Can'la yeni gönderim tarayıcıda henüz yapılmadı. Aynı kuralların otomatik testte geçmesi bu eksik gözlemin yerine tamamlandı kaydı olarak kullanılmaz.

Tarayıcı kontrolleri Codex Browser ile, 5173 ana kaydından ayrı 4175/4176 origin'lerinde yürütüldü. Playwright CLI E2E çalıştırılmadı. Teslim reddi/düzeltme arayüzü P4'te doğrulanmıştı; bu turda yeniden tam tedarik turu yapılmadı, ilgili otomatik testler geçti. Yeni dar ekran/%200/reduced-motion provası P7'de; yayın ve gerçek sunum cihazı P8'de. Ana 5173 ilerlemesi bu P6 testlerinde sıfırlanmadı.

Geçici test sekmeleri ve 4175/4176 ön izleme süreçleri kapatıldı; kullanıcının 5173 sekmesi açık bırakıldı. Test ilerlemesi tarayıcıda kalır. Açık T17 kontrolü onaylanırsa `web/` içinde `npm.cmd run preview -- --port 4175` ile aynı origin yeniden açılarak saklanan durum incelenir; sıfırlanmaz. Kaynaklar ve bu kayıt diske yazıldı; Git commit veya yayın yapılmadı.

### Sıradaki somut iş

1. Kullanıcı açıkça onaylarsa 4175'te saklanan iptal işlemini UI'dan devam ettir; Vektor bağlantısını açıp eski Ece işinin reddini ve Can'la yeni erişim/gönderimi doğrula. İptal ve eski gönderim kimlikleri: `4a40fa72-7093-4855-9216-0d89e2cdab04` oturumu, gönderim `tx:9`; işlem ID'sini ekrandan tekrar doğrula. Onay verilmezse bu gözlemi yapılmadı olarak koru.
2. Açık kontrolün sonucunu bu kayıt ve P6 kabul durumuna işle.
3. P7'de görsel tutarlılık, masaüstü/dar ekran, %200 okunabilirlik, klavye/odak, reduced motion, fullscreen ve sunum akıcılığına geç. P8 temiz kurulum/son prova/yayın olarak kalır.

![P6 sürüm geçmişi — revizyon, ret ve yeniden onay](screenshots/p6-revision-history.png)

![P6 korunmuş ret kararı ve güncel sürüme dönüş](screenshots/p6-revision-decision.png)

## 30 Eylül 2026 · Sözleşme sonucu sadeleştirmesi · Doğrulandı

**Talimat:** Finans onayı bekleyen ödeme akışını kaldır; sözleşme koşulları sağlanınca otomatik tetikleme sonucu göster. Kullanıcının sonraki sorusuyla, dış bir finans sisteminde işlem başlamış izlenimi vermeyen ifade tercih edildi.

**Çıktı:** Ana sonuç **Sözleşme koşulları sağlandı**, açıklama **Ödeme tetikleme kaydı otomatik oluşturuldu**. Ayrı ödeme/finans departmanı veya onay adımı yok. Ödeme emri verildiği veya para aktarıldığı gösterilmiyor. P1–P5 tamamlanmış durumda; bu kapsam düzeltmesi P6'yı başlatmaz. Önceki kayıtların finans onayı ve eski şema ifadeleri tarihîdir.

### Uygulanan değişiklik

- Sözleşme sonucu, üç koşulun sağlanmasına bağlı otomatik kayıt olarak sunulur. Kabul eden kişi, miktar, kabul işlemi ve ortak blok dayanakları korunur.
- SIGN senaryo özeti, parti sonucu, genel bakış, AUDIT olay etiketi, kayıt bağlantıları ve hazır sözleşme metni aynı anlatıma geçirildi. Parti son durumu Teslim kabul edildi; finans bekleme yok.
- Kabul kesinleşince aynı atomik işlemde tek tetikleme kaydı oluşur. Ayrı komut, rol veya servis eklenmedi.
- Kalıcı şema v4 ve durum triggered. Eski v1/v2/v3 kayıtları desteklenir. v3 dönüşümü yalnız awaiting_finance durumunu değiştirir; olay, işlem, blok, Merkle kanıtı, kimlikler, sayaçlar ve bekleyen işler korunur. Bütün sonuç tekrar doğrulanır; bozuk kanıt veya kayıt bağı onarılmış sayılmaz.
- Teknik paymentRequests/paymentRequestId/payment_requested adları, mevcut referansların ve kanıtların uyumluluğu için korunur; anlamları tetikleme kaydıdır. Güncel şema finans bekleme veya paid durumunu kabul etmez.
- Güncel Plan ve Senaryo, Kodlama Planı, Teknik Rehber 1.6 / bölüm 1.5 ve README güncellendi. Kaynak araştırma raporları değişmedi. Paket/lockfile/alias değişmedi.

### Doğrulama

| Kontrol | Sonuç |
|---|---|
| npm.cmd run check | Exit 0; app/node/test tip denetimleri, sıfır uyarılı lint ve yedi dosyada 120 test geçti. |
| npm.cmd exec vite -- build | Exit 0; güncel uygulamanın üretim çıktısı oluşturuldu. |
| İş kuralları | Kabul öncesinde tetikleme yok; uygun kabulde triggered; çift kabul/ret yarışı ve tekrar devam tek kayıt üretir. Pending kabulde reload ve açık devam testi yeni durumu doğrular. |
| v3 → v4 | Boş, tamamlanmış ve bekleyen kabul kayıtları; ikinci okuma; aynı kimlik/saat/sayaç/olay/blok/kanıt; açık devamda tek kayıt doğrulandı. |
| Bozuk kayıtlar | Eski kök, olay, kabul bağlantısı ve durum bozuklukları; güncel awaiting_finance/paid durumları reddedildi. v1/v2 testleri gerçek eski durumla çalışmaya devam eder. |
| Tarayıcı: korunmuş ilerleme | 5173'te önceki demo ilerlemesi açıldı. Dört belge, tamamlanmış iş emri ve 3/3 sözleşme koşulu korundu. SIGN özeti ve sözleşme ekranı yeni metinleri gösterdi. |
| Tarayıcı: AUDIT | 14 olay / 9 ortak olay korundu. Son tetikleme kaydı aynı kabul işlemi ve #8 bloğuna bağlı; iki yapraklı grubun kökü node:6754ae2b olarak kaldı. Kayıt bütünlüğünü doğrula başarılı sonuç verdi. |
| Tarayıcı: yenileme | Denetimden sözleşmeye geri dönüş ve reload sonrasında 3/3 koşul, Mert Demir'in kabulü, #8 blok ve yeni tetikleme açıklaması korundu. Son console error/warn listesi boş. |

Bu düzeltmede yeni baştan tam üretim akışı tarayıcıda tekrarlanmadı; tam iş akışı/tekilleştirme/pending/reset otomatik testleri çalıştırıldı. Üretim ön izlemesinde ayrı tarayıcı turu, dar ekran provası ve yayın yapılmadı. 5173 geliştirme sunucusu ve sözleşme sonucu sekmesi açık bırakıldı.

![Sözleşme koşulları ve otomatik tetikleme kaydı](screenshots/contract-trigger.png)

**Sıradaki somut iş: P6.** Mevcut revizyon/ret/yeni sürüm komutlarını kurum inceleme ekranlarına bağlamak, otoritenin yetki iptali kontrolünü eklemek ve kalan olumsuz dalları doğrulamak. P7 sunum/erişilebilirlik, P8 son kontrol/yayın olarak kalır.

## 29 Eylül 2026 · P5 · Doğrulandı

**Talimat:** “p5 ile devam edelim”.

**Çıktı:** Denetim filtreleri ve olay ayrıntıları, dayanak bağlantıları, blok/kayıt grubu/Merkle kanıt görünümü ve seçilen işleme bağlı ağ anlatımı tamamlandı. P1–P5 tamamlandı; sıradaki paket P6. Sekiz paketin üçü bekliyor. Önceki paketlerin aşağıdaki kayıtları tarihîdir.

### Uygulanan kapsam

- AUDIT zaman çizelgesi kayıt kapsamı, kurum, kontrol sonucu ve yerel/ortak kayıt filtreleriyle çalışır. Türkçe olay etiketi, kişi ve tam olay/işlem/sürüm/blok/grup kimliği aranabilir. Filtre ve seçili olay URL'de taşınır.
- Olay ayrıntısı aktör, kurum, zaman, sonuç, hata/karar gerekçesi, imza ve gerçek dayanak bağlantılarını gösterir. Belge sürümü, parti, teslim, sözleşme ve ödeme kendi kayıtlarına gider; revizyon filtresi sonraki üretimi eski dayanağa taşımaz.
- Her kesinleşmiş blok kendi iş olaylarından bir kanıt grubu oluşturur. Kabul ve ödeme aynı grupta iki yapraktır. Yerel erişim/bütünlük/başarısız kontrol olayları yerel kalır; sahte blok veya doğrulama düğmesi gösterilmez.
- Merkle yolu yaprak, sol/sağ kardeş ve kök bağlantısını gösterir. Tek yaprak doğrudan köktür; tek sayılı seviyede son düğüm eşlenir. Kayıt bütünlüğünü doğrula salt okumadır; yeni olay veya iş sonucu oluşturmaz. Temsilî referanslar gerçek kriptografik hash değildir.
- Ağda işlem seçimi URL'deki aynı transaction kimliğini açar. Kurum düğümleri ve ayrı sıralama hizmeti, gereken katılım ve altı kayıt aşamasıyla gösterilir. Hareket phase'den türetilir; iş kuralı veya timer üretmez. Kesinti/bekleyen devam/ret/tamamlanma durumunda hareket durur.
- Bağlantı açılması tek başına işlemi bitirmez. Açık devam güncel koşulları aynı işlem için kontrol eder. Kurum çalışanının iş onayı ile düğümlerin kayıt kontrolleri ayrı anlatılır.
- Profil yetkisi hem AUDIT hem ağ ayrıntılarında değerlendirilir. Misafir veya audit yetkisi olmayan profil yalnız kendi sonuçlarını görür; doğrudan URL başka kaydı açmaz. Denetçi rolü belge içerik guard'ını atlamaz.

### Dosyalar, şema ve kararlar

Yeni dosyalar: web/src/domain/{audit-proof,audit-selectors,network-selectors}.ts; features/audit/audit-detail.tsx; features/network/network-diagram.tsx; styles/audit-network.css; tests/unit/audit-network.test.ts; tests/helpers/legacy.ts. AUDIT/ağ sayfaları, şema, seed, engine commit, validator/migration, rota üreticileri, kayıt linkleri, SIGN denetim bağlantıları, işlem listesi ve runtime testleri güncellendi.

SCHEMA_VERSION=3 ve catalogVersion=k17-v1. Yeni alanlar auditEvent.batchId, block.proofBatchId ve snapshot.proofBatches. v1/v2 kayıtları strict eski şema kontrolünden sonra mevcut kesinleşmiş bloklardan deterministik gruplarla genişletilir; eski iş kimlikleri, olay sırası, saatler, sayaçlar, pending işlemler ve ödeme korunur. Dönüştürülmüş snapshot bütünüyle yeniden doğrulanır. Bozuk v3 kanıtı kendiliğinden yeniden oluşturulmaz.

Teknik rehber 1.5, güncel P5 eşlemesi bölüm 1.4. Rehberde izin verilen yerel olayları sonraki batch'e alma seçeneği kullanılmadı; her grup yalnız kendi kesinleşmiş iş olaylarını kapsar. Komut sayısı 15 kaldı. Paket, lockfile, import alias ve araç yapılandırması değişmedi. Gerçek blockchain, hash, DB, auth veya dış servis eklenmedi.

### Doğrulamalar

| Kontrol | Sonuç |
|---|---|
| npm.cmd run check | Exit 0; app/node/test tipleri ve sıfır uyarılı lint; yedi dosyada 113 test geçti. |
| npm.cmd exec vite -- build | Exit 0; son kodun üretim çıktısı oluştu. |
| T27 kanıt testleri | 1/2/3/5 yaprak, tek sayıda eşleme, sıra ve deterministik kök; doğrulamanın salt okunurluğu; yerel olayın kanıtsız kalması sınandı. |
| Bozuk kayıtlar | Kök, yaprak, kardeş/yön, sıra, olay alanı, yanlış blok, sahipsiz/tekrarlı grup ve yerel olaya anchor ekleme reddedildi. |
| Migration/runtime | v1/v2 geçmişi, v2 pending üretim, tamamlanmış ödeme, reload sonrası pending kabulde yedi grup, kabulde sekizinci iki yapraklı grup ve reset sonrası boş proofBatches doğrulandı. |
| T26 ilişkiler/kapsam | Şartname → parti → teslim → kabul → ödeme kimlikleri, revizyon dayanağı, karar gerekçesi, Türkçe/kimlik araması, kurum filtresi, misafir/iptal edilmiş yetki görünürlüğü sınandı. |
| T16 ağ | Gerekli düğüm kesikken grup/blok oluşmaz; bağlantı dönüşü açık devam gerektirir; aynı işlem bir kez kesinleşir. İlgisiz kurum kesintisi politikaya göre engel oluşturmaz. |
| Browser: P4 verisi | Eski tarayıcı verisi P5'te açıldı: 14 olay, 9 ortak kayıt olayı ve #8 bloğundaki kabul/ödeme korundu. İki yapraklı Merkle doğrulaması başarılı; yerel filtrede kanıt düğmesi yok. |
| Browser: bağlantılar | AUDIT → aynı transactionId'li ağ görünümü → aynı kanıt grubu geçişi çalıştı. PARTİ-017 kapsamı ve “ödeme” araması doğru olayı gösterdi. Misafir profile geçince açık olay/işlem ayrıntıları kapandı; denetçiye dönünce izinli kayıt açıldı. |
| Browser: temiz üretim çıktısı | 4174 üzerinde ayrı başlangıç: belge erişim/bütünlük → gerekli Vektor düğümü kapalı → imzalı gönderim bekledi; blok yok. Bağlantı açılınca bekleme korundu. Açık devamda aynı transactionId validating aşamasında iki hareketli yolla göründü; tek #1 blok ve tek yapraklı kanıt oluştu. Son derleme ile sayfa yenilenince kanıt aynı kaldı. |

Tarayıcı kontrolleri Browser becerisi üzerinden gerçek arayüz/klavye ile yapıldı. Geliştirme sunucusu bu oturum başında kapalıydı; yeniden başlatıldı. Eski sekme bağlantı hatası sayfasında kalınca aynı tarayıcıda yeni sekmeden devam edildi; P4 verisi silinmedi. Geçici üretim kontrolü 4174 portunda yapıldı, ana demo 5173'te korundu.

870 piksel genişliğindeki görünümde yatay taşma görülmedi (scrollWidth=855). 375×812 ayarı araçta istenmesine rağmen sayfanın ölçülen genişliği 870 kaldı; bu oturumda gerçek 375 piksel testi geçti diye kaydedilmedi. CSS dar ekran ve reduced-motion kuralları mevcut; ayrıntılı dar ekran/hareket azaltma provası P7'de yeniden yapılmalı. Playwright CLI E2E, Chromium dışı tarayıcı, nicel performans, gerçek sunum cihazı ve yayın kontrolü bu pakette yapılmadı.

Geçersiz olay URL'si kontrollü bulunamadı görünümü verdi. Son geliştirme ve üretim sekmelerinde console error/warn görülmedi. Geçici üretim sekmesi ve 4174 ön izleme sunucusu kapatıldı; viewport ayarı sıfırlandı. 5173 geliştirme sunucusu ve denetim görünümü açık bırakıldı.

![P5 olaydan Merkle köküne doğrulama](screenshots/p5-audit.png)

![P5 seçili işlemin kurum ağı](screenshots/p5-network.png)

### Sıradaki somut iş: P6

1. Mevcut REQUEST_REVISION / REJECT_SPECIFICATION / CREATE_REVISION komutlarını kurum inceleme ve hazır v1.1 ekranlarına bağla; gerekçeyi ve eski sürüm onaylarını koru.
2. Proje otoritesi için credential iptal kontrolünü ekle; gelecekteki erişim/işlemleri engelle, tarihî kayıtları silme.
3. Eksik/bozuk imza, bütünlük hatası, ağ kesintisi ve teslim reddinin mevcut ekranlarını kalan olumsuz dallarla birlikte doğrula; yeni sürüm onaylarının taşınmadığını ve kesinti sırasında iptal edilen yetkiyle işlemin kesinleşmediğini göster.
4. Yeni test sonuçlarını ve kaldığı aşamayı kaydet. P7 sunum/erişilebilirlik, P8 yayın ayrı kalır.

## 29 Eylül 2026 · P4 · Doğrulandı

**Talimat:** “p4 geçelim”.

**Çıktı:** Onaylı şartnameden üretim, kalite, sevkiyat, teslim alma ve imzalı kabul üzerinden finans onayı bekleyen tek ödeme talebine kadar ana hikâye tamamlandı. P1–P4 tamamlandı; sıradaki paket P5. Toplam sekiz paketin dördü bekliyor. Aşağıdaki P1/P2/P3 kayıtları tarihî kayıt olarak korunmuştur.

### Uygulanan kapsam

- PARTİ-017 yalnız üretime hazır iş emri ve yürürlükteki onaylı şartnameyle oluşturulur. 10 modül hedefi, üretici/alıcı ve gerçek dayanak sürüm partiye bağlanır; üretim ancak işlem kesinleşince görünür.
- Hazır kalite raporu doğrulama ve hibrit imzayla kayda alınır. Uygun olmayan rapor sevkiyatı engeller; sonraki uygun rapor eski sonucu silmez. Raporun proje, parti, şartname sürümü, miktar, bütünlük ve imza koşulları domain içinde kontrol edilir.
- Sevkiyat, fiziksel teslim alma ve teknik kabul/ret ayrı komut ve kayıtlardır. Fiziksel teslim tek başına ödeme talebi oluşturmaz. Kabul/ret, alıcı kurumun yetkili profilinden ve iki geçerli imza bileşeniyle kesinleşir.
- Gerekçeli ret sonrası yeni teslim belgesiyle düzeltme hazırlanır, yeniden sevk ve teslim alınır. Önceki ret gerekçesi, belge ve imza korunur; tarihî teslim üzerinde yeni işlem yapılamaz. Önceki teslim miktarı yeniden toplanmaz.
- Sözleşme üç gerçek iş koşulunu gösterir: 10 adet teslim, uygun kalite raporu ve imzalı kabul. Son kabul ile aynı kesinleşmede tek ödeme talebi oluşur; durum `awaiting_finance` olarak kalır. Gerçekleşmiş ödeme üretilmez.
- Kalite ve teslim belgeleri ortak belge listesine, yetkili ön izlemeye ve imza geçmişine bağlandı. Sözleşmeden dayanak belgelere/teslim kararına, denetim olayından ilgili kayda gidilebilir.
- Genel bakış, üç senaryo seçimi, bekleyen işler ve SIGN ekranı aynı domain durumunu okur. Sonuçtan önce başarı görünmez; doğru kuruma geçiş açık profil düğmesiyle yapılır.

### Dosyalar ve kararlar

Yeni ana dosyalar: web/src/domain/{records,evidence,supply,supply-selectors,validate-supply}.ts; features/workflow/{supply-page,contract-page}.tsx; app/record-routes.ts; styles/supply-flow.css; tests/helpers/scenario.ts; tests/unit/supply.test.ts. Şema, seed, engine, snapshot doğrulaması, storage migration, runtime testleri, belge/içerik/imza geçmişi, kimlik, genel bakış, bekleyen işler, denetim bağlantıları ve rotalar güncellendi. Başlangıç amaçlı related-page.tsx yerine gerçek parti ve sözleşme ekranları kullanılır.

Yedi tedarik komutuyla komut sayısı 15 oldu: COMPLETE_PRODUCTION, ATTACH_QUALITY_REPORT, SHIP_DELIVERY, RECEIVE_DELIVERY, ACCEPT_DELIVERY, REJECT_DELIVERY ve PREPARE_CORRECTED_DELIVERY. Kesinleşme etkileri, kaynak rezervasyonu, tekrar tıklama tekilleştirmesi ve yakalanmış aktör bağlamı mevcut motor üzerinden yürür. Kabul ile ödeme olayı aynı blokta yer alır.

SCHEMA_VERSION=2; catalogVersion=k17-v1 korundu. Geçerli P2/P3 v1 kaydının mevcut belge, imza, onay ve bekleyen işlemleri korunarak iki yeni tablo eklenir. Desteklenmeyen veya ilişkileri bozuk veri kendiliğinden ezilmez. Bekleyen kalite/ilk sevkiyat imzası, commit sırasında oluşturulacak deterministik belge sürümüne bağlanabilir; validator yalnız ilgili komutun hesapladığı tam sürüm kimliğine bu istisnayı tanır. Kesinleşmiş imzalar mevcut sürüme bağlı olmak zorundadır.

Paket, lockfile, alias ve araç yapılandırması değişmedi. Teknik rehber 1.4 sürümüne çıkarıldı; 1.3 bölümünde P4 dosya, şema ve import eşlemesi var. Gerçek blockchain, kriptografi, DB, auth, upload veya ödeme servisi eklenmedi.

### Doğrulamalar

| Kontrol | Sonuç |
|---|---|
| npm.cmd run check | Exit 0; app/node/test tipleri, sıfır uyarılı lint ve altı dosyada 89 test geçti. |
| npm.cmd exec vite -- build | Exit 0; son kaynak kodun üretim çıktısı oluştu. Öncesindeki check tüm TypeScript projelerini doğruladı. |
| Tedarik birim testleri | 25 yeni test: tam akış, commit öncesi etkisizlik, onaysız üretim, yanlış rol/miktar, başarısız kalite, yanlış proje/alıcı/parti/sürüm, bozuk içerik, dört geçersiz imza bileşeni, teslim almadan kabul, ret/düzeltme geçmişi ve tek ödeme sınandı. |
| Yarış ve veri bütünlüğü | Tekrarlanan kabul, eşzamanlı ret, ağ beklerken yetki iptali, v1.1 dayanak bağının korunması, bozulan teslim/karar/ödeme/imza ilişkileri ve v1 → v2 geçişi sınandı. |
| Yeni runtime akışı | Eski v1 onaylı kayıttan üretim → kalite → teslim → 2/3 koşul → bekleyen kabulde reload → açık devam → tek ödeme; profil/senaryo değişimi, sekiz blok, Mert'e bağlı kabul ve reset sonrası eski callback etkisizliği sınandı. |
| Tarayıcı: eski kayıt | Açık P3 kaydı dönüştürüldü; onaylı şartname ve üç eski imza korundu. Üretim kesinleşmeden miktar sıfır kaldı. |
| Tarayıcı: kalite ve sözleşme | Uygun olmayan kalite sevkiyatı kapattı; uygun yeni raporla ilerledi. Fiziksel teslim sonrası sözleşme 2/3 ve ödeme yok; kabul sonrası 3/3 ve finans onayı bekleyen tek talep gösterildi. |
| Tarayıcı: ret ve düzeltme | Ret gerekçesi kaydedildi; ikinci teslim yeni belgeyle sevk/teslim edildi. Önceki teslim bağlantısı tarihî kaydı açtı ve iş eylemini kapattı. Kabul ve talep doğru ikinci teslimi dayanak aldı; miktar 10 kaldı. |
| Tarayıcı: bekleyen kabul | Kabul başlatılıp sayfa yenilendi. Devam edilene kadar ödeme oluşmadı; başlangıç profili Ece'ye dönse de işlem sahibi Mert olarak korundu. Açık devamdan sonra tek talep oluştu. |
| Tarayıcı: sıfırlama ve baştan akış | Reset iki başlangıç belgesine döndü, tüm tedarik/ödeme kayıtlarını temizledi. Şartname doğrulaması ve iki kurum onayı dahil temiz ana akış yeniden tamamlandı: dört belge, sekiz blok, bir finans talebi. Kalite belgesi v1.0 ve kendi imza geçmişiyle açıldı. |
| Dar ekran | Parti ve sözleşme 375×812 ayarında kontrol edildi; scrollWidth=360, innerWidth=375. Yatay taşma yok. Masaüstü görünümü geri yüklendi. |
| Üretim ön izlemesi | 4173'te korunmuş P3 kaydından bütün P4 olumlu akışı yürütüldü. Tamamlanmış sözleşme doğrudan yenilenince 3/3 koşul, Mert'in kabulü ve #8 bloğuna bağlı finans talebi korundu. Üç senaryo seçimi aynı dört belgeyi ve tamamlanmış süreci gösterdi. Geliştirme ve üretim sekmelerinin son console kontrollerinde error/warn görülmedi. Geçici test sekmesi ve ön izleme sunucusu kapatıldı. |

Tarayıcı denemeleri Codex Browser ile gerçek arayüz üzerinden yapıldı. Playwright CLI E2E paketi, Chromium dışı tarayıcılar, nicel performans ve gerçek sunum bilgisayarı bu aşamada sınanmadı. Yayın yapılmadı. 5173 geliştirme görünümü tamamlanmış PARTİ-017 ekranında bırakıldı; baştan sunmak için “Demoyu sıfırla” kullanılabilir. Ekran görüntüleri aşağıda kayıtlıdır.

### Sıradaki somut iş: P5

1. AUDIT zaman çizelgesini olay ayrıntıları, filtreler ve mevcut sürüm/parti/sözleşme dayanaklarıyla tamamla.
2. Ortak kayda kesinleşmiş olaylardan Merkle kayıt grupları ve kanıt görünümü üret; yerel kontrolleri ortak kayıt olaylarından ayır.
3. Ağın kurum/düğüm/sıralama adımlarını mevcut işlem motoruna bağla; animasyon iş sonucu üretmesin.
4. Ağ kesintisi, açık devam ve denetim bağlantılarının aynı kesinleşmiş işlemi anlattığını doğrula. P6'nın kalan revizyon/ret/iptal ekranları, P7 sunum iyileştirmeleri ve P8 yayın ayrı kalır.

![P4 tamamlanmış üretim, kalite ve teslim akışı](screenshots/p4-supply.png)

![P4 üç sözleşme koşulu ve finans onayı bekleyen talep](screenshots/p4-contract.png)

## 29 Eylül 2026 · P3 · Doğrulandı

**Talimat:** “p3 ile devam et”.

**Çıktı:** Yetkili belge erişiminden iki kurum onayı ve üretime hazır iş emrine kadar ID/SIGN akışı tamamlandı. P1–P3 tamamlandı; sıradaki paket P4. Toplam sekiz paketin beşi bekliyor. Aşağıdaki P1/P2 kayıtları tarihî kayıt olarak korunmuştur.

### Uygulanan kapsam

- Kimlik ekranında seçili kişinin yetki belgesi, veren kurum, proje, tarihler ve iptal durumu gösterilir. Beş erişim koşulu ve yalnız gerekli sonuçları açıklayan ZK görünümü aynı erişim kaydına bağlıdır; tam credential kanıt görünümüne aktarılmaz.
- Belge ve kimlik istekleri belge/sürüm parametresiyle bağlanır. Bilinmeyen veya başka belgeye ait sürüm kontrollü bulunamadı ekranına gider. Profil değişiminde erişim yeniden değerlendirilir; denetçi ve misafir açık belge içeriğini göremez.
- Hazır HTML içerik seçilen sürümün şablonundan gelir. Orijinal/değiştirilmiş örnek seçimi miktarı ve görünen özeti değiştirir; eski içerik mutasyona uğramaz. Değiştirilmiş kontrol sonrası orijinal için yeniden bütünlük kontrolü gerekir.
- Depolama ayrıntılarında şifreli içerik deposu ve ortak kaydın özet/sürüm/işlem bilgileri ayrılır. ML-KEM anahtar kurma/koruma anlatımı ECDSA/ML-DSA imzalarından ayrıdır. Hazır fingerprint metinleri gerçek kriptografik çıktı değildir.
- Hibrit imza panelinde ECDSA ve ML-DSA ayrı bileşenlerdir. Dört eksik/geçersiz fixture seçeneği domain tarafından reddedilir. İki geçerli bileşen aynı sürüm ve işlem için tek imza paketi oluşturur; UI kendi başarı bayrağını üretmez.
- Atlas Savunma ve Proje Otoritesi kendi profillerinde aynı şartnameyi bekleyen iş olarak açar. Açık profil geçiş düğmesi belge/sürüm rotasını korur; rol kendiliğinden değiştirilmez.
- Gönderim ve iki kurum kararı zaman çizelgesinde, imzalayan/kurum/sürüm ve kayıt durumu imza geçmişinde gösterilir. Karar yalnız `committed` işlemden sonra kesinleşmiş görünür.
- Son onay şartnameyi yürürlüğe alır; iş emrini aynı onaylı sürüme bağlayarak ready yapar. Genel bakış, SIGN, bekleyen işler ve iş emri ekranı bu ortak durumu okur. Üretilen miktar hâlâ sıfırdır; üretim/teslim/ödeme kaydı oluşturulmaz.

### Dosyalar ve kararlar

Yeni ana dosyalar: web/src/domain/document-selectors.ts; data/document-content.ts; components/shared/pending-work.tsx; features/workflow/{document-preview,storage-details,signature-panel,approval-timeline}.tsx; styles/document-flow.css; tests/unit/document-flow.test.ts. Kimlik/belge/genel bakış/iş akışı/bağlı kayıt ekranları, routes, durum etiketi ve runtime entegrasyon testleri güncellendi.

Paket, lockfile, alias, araç yapılandırması, kalıcı şema ve sekiz komutun sözleşmesi değişmedi. SCHEMA_VERSION=1 ve catalogVersion=k17-v1 korundu; P2 kayıtları kullanılabilir. Teknik rehber 1.3 sürümüne çıkarıldı; 1.2 bölümünde güncel P3 dosya/import/veri eşlemesi bulunur. Gerçek blockchain, kriptografi, DB, auth, upload veya dış servis eklenmedi.

### Doğrulamalar

| Kontrol | Sonuç |
|---|---|
| npm.cmd run check | Exit 0; app/node/test tipleri, sıfır uyarılı lint ve beş dosyada 63 test geçti. |
| npm.cmd exec vite -- build | Exit 0; son kodun üretim çıktısı oluştu. Öncesindeki check tüm TypeScript projelerini doğruladı. |
| Yeni seçici/içerik testleri | Yanlış sürüm bağı, aktörler arasında erişim taşınmaması, iptal/tarih/credential revision değişimi, sınırlı kanıt, tampered → original yeniden kontrolü ve sürüm şablonunun bağımsızlığı sınandı. |
| Yeni runtime akışı | Üç aktörle gönderim → prime → authority; bekleyen işin doğru profile geçmesi; son commit öncesi kilit; üç blok, üç hibrit imza, iki onay ve onaylı sürüme bağlı ready iş emri; yeniden açılışta sonuç korunması sınandı. |
| T03/T05 tarayıcı | Açık belge üzerinde denetçi ve misafir seçilince ön izleme kaldırıldı. Erişim denemeleri reddedildi; yetkili profile dönüldüğünde kendi erişimi korundu. |
| T06/T07 tarayıcı | 12 adetli değiştirilmiş örnek özet uyuşmazlığı verdi ve gönderim kapandı. Orijinal 10 adetli içerik yeniden kontrol edildi. Eksik/geçersiz ECDSA ve eksik/geçersiz ML-DSA ayrı ayrı denendi; hiçbiri imza geçmişi veya gönderim oluşturmadı. |
| T08/T09/T15 tarayıcı | Kuyruktaki karar kesinleşmiş görünmedi. Profil/rota/senaryo değişimi sonucu silmedi; Ece'nin gönderimi başka kişinin üzerine geçmedi. Atlas onayından önce otorite kararı kapalı kaldı. İki kurum onayı sırayla üç ortak kayda ulaştı. |
| Bekleyen işler | Derlenmiş uygulamada Mert'in genel bakışında aynı v1.0 bekleyen işi göründü ve bağlantısıyla belge açılıp onaylandı. |
| Yenileme ve hazır iş emri | Geliştirme görünümü yenilendiğinde onaylı belge ve üç imza korundu. İş emrinin dayanak bağlantısı v1.0'a gitti; teknik onay tamamlandı, üretim/kalite/teslim bekledi. |
| Dar ekran | Belge ve kimlik ekranları 375×812 ayarında kontrol edildi; scrollWidth=360, innerWidth=375. Yatay taşma yok. Masaüstü görünümü geri yüklendi. |
| Üretim ön izlemesi | 4173 üzerinde doğrudan belge rotası, erişim/bütünlük/gönderim, iki kurum onayı, bekleyen iş bağlantısı, tedarik görünümü ve depolama/imza ayrıntıları denendi. Yabancı sürüm hem belge hem kimlik rotasında reddedildi. Console error/warn görülmedi. Geçici sekme ve ön izleme sunucusu kapatıldı. |

P2'deki bir kez gözlenen animasyon hatası bu P3 kontrollerinde tekrar görülmedi; kök nedeni çözüldü diye işaretlenmedi. Tarayıcı denemeleri Codex Browser ile gerçek arayüz/klavye üzerinden yapıldı. Playwright CLI E2E paketi, Chromium dışı tarayıcı, BFCache, nicel performans ve gerçek sunum bilgisayarı bu aşamada sınanmadı. Yayın yapılmadı. 5173 geliştirme görünümü onaylı şartnamede açık bırakıldı; baştan sunmak için “Demoyu sıfırla” kullanılabilir.

### Sıradaki somut iş: P4

1. Mevcut ready iş emrinden PARTİ-017 üretimini başlatan/tamamlayan komut ve görünümü ekle; onaysız şartnameyle ilerlemeyi engelle.
2. Hazır kalite raporu, sevkiyat, fiziksel teslim alma ve teknik teslim kabulünü ayrı kayıtlar olarak bağla.
3. Sözleşme koşullarını bu kayıtlardan türet; tüm koşullar sağlandığında tek ödeme talebi oluştur ve finans onayı beklediğini göster.
4. Şema/komut union/guard/validator/storage migration değişikliklerini birlikte değerlendir; üç senaryo görünümünü aynı kayıtlara bağla.
5. Başlangıçtan finans onayı bekleyen talebe kadar olumlu akışı ve kritik engelleri doğrula. Merkle/batch P5, tam revizyon/ret/iptal kontrol ekranları P6'da kalır.

![P3 yetki belgesi ve sınırlı kanıt görünümü](screenshots/p3-identity.png)

![P3 onaylı şartname, kurum kararları ve imza geçmişi](screenshots/p3-approved.png)

## 29 Eylül 2026 · P2 · Doğrulandı

**Talimat:** “tamam p2 ile devam et o halede”.

**Çıktı:** Ortak veri modeli, saf işlem motoru ve yerel kayıt altyapısı eklendi. P1 ve P2 tamamlandı; sıradaki paket P3. Bu kayıt tam senaryonun tamamlandığı anlamına gelmez. Aşağıdaki P1 kaydı tarihî kayıt olarak korunmuştur.

### Uygulanan kapsam

- Katalogdan bağımsız başlangıç snapshot'ı: üç kurum, altı profil, beş credential, iki hazır belge, şartname v1.0, iş emri ve sözleşme. Üretim/teslim/ödeme tabloları başlangıçta boş.
- Zod'dan çıkarılan tipler, strict komut şemaları, kayıtlar arası bağ ve süreç değişmezlerinin doğrulaması. Domain React, Zustand, DOM, storage ve timer'dan bağımsızdır.
- Sekiz komut: erişim, bütünlük, şartname gönderimi, iki aşamalı kurum onayı, revizyon talebi, ret, yeni sürüm ve credential iptali. Kurum onayı tek komutun prime/authority parametresiyle ayrılır.
- Erişim/bütünlük sonucu aktör, credential sürümü ve belge sürümüne bağlanır. Gönderim başka profilin veya başka içeriğin doğrulamasını kullanamaz. Klasik/PQ imzalarının ikisi de geçerli olmalı; burada sonuçlar hazır fixture'lardır.
- Saf submit/advance/commit, yakalanmış aktör bağlamı, bekleyen kaynak rezervasyonu, mantıksal senaryo saati ve tekilleştirme. Aynı komut tekrar tıklanınca ikinci transaction oluşturmaz. Çatışan kurum kararları birlikte ilerlemez.
- Tek runner queued → validating → endorsed → ordered → committing → committed sırasını yürütür. Son adım iş etkisini, denetim olayını ve blok referansını aynı snapshot'ta oluşturur. Animasyon business sonucu üretmez.
- Gerekli düğüm kapalıysa işlem waiting_network olur. Bağlantıyı açmak tek başına kesinleştirmez; açık devam işlemi güncel yetki/sürüm/imzayı yeniden kontrol eder. Belge beklerken bağımsız yetki iptali uygun diğer kurumlarla kesinleşebilir; eski belge işlemi sonra reddedilir.
- Domain/presentation store ayrımı, React hook'ları ve bootstrap kuruldu. Rol/senaryo/rota değişimi ortak kaydı değiştirmez; işlem başlatan kişi sonradan seçilen profille değiştirilmez.
- localStorage anahtarı quantura-demo:domain; SCHEMA_VERSION=1, catalogVersion=k17-v1. Yalnız snapshot saklanır. Hydration bitmeden yazma/komut/runner kapalıdır. Bozuk/uyumsuz kayıt korunur ve açık kurtarma seçeneği gösterilir.
- Pending reload açık devam onayı bekler; tamamlanan işlem tekrarlanmaz. Reset yalnız uygulamanın kendi kaydını yeni runId ile değiştirir, timer'ları iptal eder, seçimi/rotayı başlangıca alır. Eski callback yeni oturuma yazamaz.
- Web Locks ile tek yazıcı sekme. İkinci sekme salt okunurdur; yönetimi devralırken diskteki en son snapshot tekrar okunur. Web Locks veya saklama kullanılamazsa açık bellek modu; yazma hatasında başarılı iş sonucu geri alınmaz.
- P2'yi arayüzde deneyebilmek için belge erişimi/bütünlüğü/gönderimi, temel işlem listesi, ağ bağlantı anahtarları, dinamik belge durumları ve temel denetim listesi bağlandı. Reset onayı ve recovery ekranı eklendi.

### Dosyalar ve kararlar

Yeni ana dosyalar: web/src/domain/{schemas,permissions,engine,validate-snapshot,errors,labels}.ts; data/create-initial-state.ts; state/create-domain-store.ts; simulation/create-runner.ts; infrastructure/storage/{validated-storage,migrations,storage-lease}.ts; app/{bootstrap,create-demo-runtime}.ts; components/shared/{session-controls,command-feedback,transaction-list}.tsx. Mevcut provider/hook/ekran/CSS dosyaları ortak duruma bağlandı.

Paket, lockfile ve araç yapılandırması değişmedi. Küçük domain modülleri schemas.ts ve engine.ts içinde toplandı; ileri aşamaların boş dosyaları oluşturulmadı. Planlanan geniş şemayla mevcut alt kümenin eşlemesi teknik rehber 1.1 bölümüne eklendi. Gelecek schema genişlemesinde migration/SCHEMA_VERSION yeniden değerlendirilecek; P1 kayıt üretmediği için şu an eski sürüm dönüşümü yok.

### Doğrulamalar

| Kontrol | Sonuç |
|---|---|
| npm.cmd run check | Exit 0; app/node/test tipleri ve sıfır uyarılı lint geçti. Dört test dosyasında 54 test geçti. |
| npm.cmd run build | Exit 0; üretim çıktısı oluştu. Son guard/validator iyileştirmesinden sonra check ve npm.cmd exec vite -- build tekrar geçti. Chunk/config uyarısı yok. |
| Seed ve guard'lar | T01, T04; hatalı issuer/proje/tarih, iptal, misafir/denetçi, erişim ön koşulu, aktör/içerik/sürüm ve ikili imza bağları sınandı. |
| İşlem çekirdeği | T08, T14 çekirdeği, T15, T16–T18, T36; commit öncesi etkisizlik, tek sonuç, onay sırası, revizyon geçmişi, kesinti ve iptal yarışı sınandı. Ödeme tekilleştirmesi henüz P4 kapsamında. |
| Runtime/storage | T19–T25, T35; reset/eski callback, pending reload, bozuk JSON/ilişkiler, desteklenmeyen sürüm, okuma/kota hatası, bellek modu, görünürlük, çift start, dispose, hydration kapısı ve sekme devri sınandı. |
| Web Locks adaptörü | Gerçek adaptör, kontrollü LockManager ile test edildi: kilit yaşamı, ikinci sekme, serbest bırakma, gecikmiş edinme ve API hatası. |
| Tarayıcı: belge | 5173 üzerinden hazır belgenin erişim/bütünlük kontrolü, imzalı gönderim ve pending durumda reload denendi. Tek işlem devam onayı bekledi; profil değişince sahibi Ece Yılmaz olarak kaldı. |
| Tarayıcı: ağ/denetim | Alt yüklenici bağlantısı kapatılınca işlem bekledi; açınca kendiliğinden bitmedi. Devam ile tek kayıt oluştu. AUDIT: üç olay, yalnız gönderim ortak kayıtta; iki yerel kontrol ayrı kaldı. |
| Tarayıcı: iki sekme | Aynı origin'de ikinci sekme salt okunur açıldı; reset/ağ kontrolleri kapalıydı. İlk sayfa ayrılınca yönetim devralındı, son tek kayıt korundu. Geçici ikinci sekme kapatıldı. |
| Tarayıcı: reset | Vazgeç geçmişi korudu; Başlangıca dön genel bakışa götürdü, şartname tekrar doğrulama bekledi, denetim sayıları 0/0 oldu. |
| Dar ekran | 375×812 ayarında AUDIT ve yeni oturum çubuğu görüntülendi; sayfa genişliği viewport'u aşmadı (scrollWidth 360, innerWidth 375). Sonrasında varsayılan masaüstü görünümü geri yüklendi. |
| Üretim ön izlemesi | 4173 üzerinde doğrudan belge rotası, erişim/bütünlük/gönderim, tek kesinleşme ve sıfırlamayla genel bakışa dönüş denendi. Bu sekmede console error/warn görülmedi; test sekmesi kapatıldı. |

**Tekrar üretilemeyen geliştirme gözlemi:** 5173 sekmesinin kaydında 29 Eylül 00:34:51'de bir kez `Cannot use 'in' operator to search for 'animation' in undefined` görüldü. Zaman damgası sıfırlama denemesinden önceye aittir; sıfırlamaya bağlayan ilk varsayım doğrulanmadı. Sonraki sıfırlama, yeniden açılış ve ayrı üretim sekmesindeki aynı akışta tekrar görülmedi. Kaynağı kesinleşmedi; hata gizlenmedi, bağımlılıklar veya animasyon davranışı bu varsayımla değiştirilmedi. P3/P7 tarayıcı kontrollerinde tekrarlanırsa stack/koşullar yakalanarak araştırılmalı.

Tarayıcı etkileşimleri Codex Browser ile, erişilebilir kontrollerin klavye yolları da kullanılarak doğrulandı. Playwright CLI E2E paketi çalıştırılmadı. Bozuk storage/kota testleri kontrollü entegrasyon ortamında yapıldı; gerçek tarayıcının saklama alanına test verisi enjekte edilmedi. BFCache, Chromium dışı tarayıcı, gerçek sunum cihazı ve nicel performans ayrıca denenmedi. 5173 yerel geliştirme ön izlemesi teslim için açık; yayın yapılmadı.

### Sıradaki somut iş: P3

1. Mevcut credential/erişim çekirdeğine yetki belgesi ve ZK anlatımını bağla.
2. Belge içeriği, depolama açıklaması ve ortak kayıtta tutulan özetin ayrımını göster.
3. Klasik/PQ imzaları için ayrı görsel adımlar ve fixture sonuçlarını sun.
4. Hazır APPROVE_SPECIFICATION çekirdeğine Atlas Savunma ve Proje Otoritesi karar ekranlarını bağla; onay zaman çizelgesini ekle.
5. Başlangıçtan onaylı şartname ve ready iş emrine kadar belge akışını tarayıcıda doğrula. Üretim/teslim/ödeme P4, Merkle/batch P5, tam olumsuz dal kontrolleri P6'da kalır.

![P2 denetim izi — sıfırlama testinden önceki üç olay ve tek ortak kayıt](screenshots/p2-audit.png)

## 28 Eylül 2026 · P1 · Doğrulandı

**Talimat:** “İlk aşamadan kodlamaya başla.”

**Çıktı:** İlk çalışan QUANTURA Demo arayüzü. Uygulama kökü `web/`; mevcut araştırma raporları korunmuştur. P1 tamamlandı; P2–P8 henüz uygulanmadı. Bu kayıt bütün demonun bitirildiği anlamına gelmez.

### Uygulanan kapsam

- React/TypeScript/Vite, Tailwind 4, shadcn/Base UI, Router, Zustand, Motion, Lucide ve Zod kuruldu. npm kullanılıyor; doğrudan sürümler exact, bağımlılık ağacı lockfile ile sabit.
- Genel Bakış, ID, SIGN, AUDIT ve Ağ görünümü bağlandı. Belge, parti ve sözleşme ayrıntı rotaları ile bilinmeyen sayfa/kayıt durumları eklendi.
- K-17, 10 sensör modülü, üç kurum, altı profil ve iki hazır belge aynı katalogdan okunuyor. Şartname v1.0 doğrulama bekliyor; sözleşme başlangıç senaryosuna göre yürürlükte.
- Belge ve Yetki / Tedarik Zinciri / Sözleşme seçimi görünümleri değiştirir. Rol ve senaryo seçimi sayfalar arası gezinmede korunur.
- Şartname ve sözleşme HTML olarak paketlenir; yükleme gerekmez. Denetçi/misafir profilleri belge içeriğini görmez. Bu yalnız demo görünürlüğüdür; veri zaten istemci paketindedir ve gerçek güvenlik sınırı değildir.
- Kimlik/doğrulama/onay işlemleri henüz aktif değildir. Üretim, denetim ve ağ işlem sayıları sıfırdır; gerçekleşmemiş işleme başarı sonucu verilmez.
- Koyu petrol gezinme alanı, açık belge yüzeyi, yeşil/kehribar durum etiketleri, yerel Geist fontu, favicon, kısa Motion geçişleri ve azaltılmış hareket desteği var.
- shadcn Dialog proje bilgilerini gösterir; Select profili değiştirir. Mobil gezinmenin erişilebilir adları ve ana içeriğe geç bağlantısı eklendi.

### Gerçek dosyalar ve sınırlar

| Alan | Dosya / klasör |
|---|---|
| Kurulum ve kilit | `web/package.json`, `web/package-lock.json`, `web/.npmrc`, `web/.node-version` |
| Config | `web/tsconfig*.json`, `web/vite.config.ts`, `web/vitest.config.ts`, `web/playwright.config.ts`, `web/eslint.config.js`, `web/tooling/paths.ts`, `web/components.json` |
| Uygulama ve router | `web/src/main.tsx`, `web/src/app/` |
| İlk katalog şeması | `web/src/domain/catalog-schema.ts` |
| Hazır içerik | `web/src/data/catalog.ts` |
| Sunum seçimleri | `web/src/state/create-presentation-store.ts` |
| Ekranlar | `web/src/features/{overview,identity,workflow,audit,network}/` |
| Ortak görünüm | `web/src/components/{ui,shared}/`, `web/src/styles/` |
| Varlık | `web/public/favicon.svg` |
| P1 testleri | `web/tests/unit/catalog.test.ts` |
| Yerel çıktı | `web/dist/` (üretilir, kaynak olarak tutulmaz) |

Bu aşamada `useDemoSelector` yalnız PresentationState okur; P2'de rehberdeki domain/presentation ayrımıyla genişletilecek. `canPreview`, tam yetki/iptal/komut denetiminin yerine geçmez. P2 domain şeması hazırmış gibi kabul edilmemeli.

### Paket ve yapılandırma kararları

Tam sürüm tablosu [teknik rehberin 3.3 bölümünde](QUANTURA-Demo-Teknik-Uygulama-Rehberi.md#33-doğrulanan-p1-sürüm-kaydı). Doğrulanan ortam Node 22.16.0 / npm 10.9.2. React Router 8'in Node koşulu ve TypeScript 7'nin lint uyumsuzluğu nedeniyle Router 7.18.4 / TypeScript 6.0.3 seçildi. Kullanım dışı ESLint 9 yerine uyumlu ESLint 10 kullanıldı.

shadcn 4.21.0 komutunda Base UI temeli ve `nova` ön ayarı seçildi. Çıktıda kullanılan `cn`, CVA, animasyon CSS ve font paketleri korunur. Radix API'leri karıştırılmaz. TypeScript/Vite/Vitest aynı `@/` yolunu kullanır. Vite 8'in config import uyarısı `.ts` uzantısıyla giderildi. Ekranlar lazy import edilir; React, Base UI ve Motion ayrı vendor parçalarıdır. Son build'de parça boyutu uyarısı yok.

### Doğrulamalar

Komutlar `web/` içinde çalıştırıldı:

| Kontrol | Sonuç |
|---|---|
| `npm.cmd ci --no-fund` | Exit 0; 476 paket kuruldu, 0 audit bulgusu. İlk denemede çalışan Vite'ın Windows dosya kilidi vardı; sunucu durdurularak tekrarlandı ve geçti. |
| `npm.cmd ls --depth=0` | Exit 0; exact paketler çözülüyor. |
| `npm.cmd ls react react-dom vite @vitejs/plugin-react tailwindcss zustand --all` | Exit 0; React/DOM 19.3.0 tek sürüm, uyumsuz peer yok. |
| `npm.cmd run check` | Exit 0; app/node/test TypeScript denetimleri ve lint geçti, 3 Vitest testi geçti. |
| `npm.cmd run build` | Exit 0; Vite üretim çıktısı oluşturuldu, config/chunk uyarısı yok. |
| `npm.cmd exec vite -- build` | Son CSS taşma düzeltmesinden sonra Exit 0. |
| Yerel HTTP | 5173 geliştirme ve 4173 üretim ön izlemesi HTTP 200. |
| Tarayıcı | Beş ekran, hazır şartname, denetçi erişim engeli, rolün gezinmede korunması, üç senaryo, Dialog açılışı ve Escape ile kapanışı denendi. |
| Responsive | Genel Bakış 1366×768 ve 375×812 ölçülerinde kontrol edildi. Mobil tabloda mutlak konumlu erişilebilir etiketin oluşturduğu sayfa taşması, kaydırma kapsayıcısına `position: relative` eklenerek giderildi. Sayfa genişliği viewport'u aşmıyor; tablo kendi içinde kayar. |
| Üretim tarayıcısı | 4173 üzerinden derlenmiş ana ekran ve doğrudan `/sign/documents/doc-specification` adresi açıldı; temiz kurulumdan sonraki doğrulamada yeni console error/warn görülmedi. Geçici 4173 sunucusu test sonunda durduruldu; 5173 geliştirme ön izlemesi teslim için açık bırakıldı. |

Üç birim testi: hazır kataloğun geçerliliği, tanımsız belge sahibi kurumunun reddi, seçimler arası profil korunması/geçersiz kimliğin yoksayılması/sıfırlama.

Tarayıcı kontrolleri Codex Browser üzerinden yapıldı; **Playwright CLI E2E paketi çalıştırılmadı**. Playwright yapılandırması ileri aşamaların kalıcı E2E senaryoları için hazırdır. 1920×1080, %200 metin, Chromium dışı tarayıcı ve gerçek sunum bilgisayarı henüz denenmedi. Nicel hız/FPS iddiası yoktur.

### Bilinen kapsam sınırları

- localStorage, runId/senaryo saati, domain komutları, ağ yürütücüsü ve demo sıfırlama UI'ı P2'de eklenecek. P1 sayfa yenilemesinde seçimler başlangıca döner.
- İmza, kimlik ispatı, onay, revizyon, üretim, teslim ve ödeme talebi akışları çalışmıyor; P3–P6 kapsamı.
- Statik ağ çizimi P1 anlatım yüzeyidir; çalışan Hyperledger bağlantısı, blok veya TPS sayacı yoktur.
- Hosting yoktur. Başka bilgisayarda açılacak yayın bağlantısı P8'de hazırlanır. `.env` ve dış servis gerekmiyor.
- İlk tasarım yönü kullanıcı geri bildirimine açıktır; P7 sunum/erişilebilirlik provasının tamamlandığı iddia edilmez.

### Sıradaki somut iş: P2

1. Mevcut katalog ve sabit kimlikleri koruyarak teknik rehberin 9–18 bölümlerindeki domain şemasını ve bağımsız `createInitialState` üreticisini oluştur.
2. Yetki/ön koşul kontrolü, komut sonuçları, tekilleştirme, işlem kesinleşmesi ve olay eklemeyi saf fonksiyonlarla kur.
3. Domain store ve tek işlem yürütücüsünü bağla; animasyon iş sonucunu belirlemesin.
4. Sürüm kontrollü localStorage, kurtarma, yenileme/devam etme ve runId ile güvenli sıfırlamayı ekle.
5. Bu kuralları Vitest ve ilgili tarayıcı senaryolarıyla doğrula; P1 arayüzünü yeni ortak duruma bağla. Gerçek blockchain/auth/DB ekleme.

![P1 genel bakış](screenshots/p1-overview.png)
