# QUANTURA Demo

**Son çalışma: 29 Eylül 2026 — P5 tamamlandı**

Bu çalışma alanı, METUChain Qore ekibinin QUANTURA projesini anlatan web demosunu, uygulama planlarını ve kaynak raporları içerir. Uygulama kökü `web/` klasörüdür.

## Çalıştırma

Doğrulanan ortam: Node 22.16.0, npm 10.9.2. Vercel ile aynı ailede kalmak için proje Node 22.13+ (yalnız 22 ailesi) kullanır.

```powershell
cd web
npm.cmd ci
npm.cmd run dev
```

Yerel adres: **http://127.0.0.1:5173/**. Bu adres geliştirme bilgisayarında çalışır; yayımlanmış sunum bağlantısı değildir. Windows'ta `npm ci` öncesi çalışan geliştirme sunucusunu durdurun; yerel paket dosyaları kilitlenebilir.

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

`check`: uygulama/araç/test tipleri, lint ve birim testleri. `build`: `web/dist/` statik çıktısı. `preview`: derleme çıktısını 4173 portunda açar. `.env`, API anahtarı veya auth bilgisi gerekmez. Fontlar ve hazır belge içerikleri uygulamayla paketlenir.

**[Son çalışma kaydı ve sonraki adım](Project_Resources/QUANTURA-Demo-Calisma-Kaydi.md)**

## Güncel çalışma referansı

**[QUANTURA Demo — Güncel Plan ve Senaryo](Project_Resources/QUANTURA-Demo-Guncel-Plan-ve-Senaryo.md)**

Yeni çalışmaya başlamadan önce bu belge okunmalıdır. Kullanıcının konuşmada netleştirdiği demo kapsamını, ekranları, veri yaklaşımını, uçtan uca senaryoyu, olumsuz durumları ve tamamlanma ölçütlerini içerir.

**[QUANTURA Demo — Kodlama Planı](Project_Resources/QUANTURA-Demo-Kodlama-Plani.md)**

Teknoloji temelini, veri modelini, işlem kurallarını, sekiz geliştirme paketini ve doğrulama ölçütlerini içerir. Kodlama başladığında kapsam için senaryo belgesi, uygulama sırası için kodlama planı birlikte kullanılmalıdır.

**[QUANTURA Demo — Teknik Uygulama ve Entegrasyon Rehberi](Project_Resources/QUANTURA-Demo-Teknik-Uygulama-Rehberi.md)**

Kodlama boyunca kullanılacak ayrıntılı teknik referanstır. Paket/sürüm seçimi, import ve yapılandırma sözleşmeleri, dosya sorumlulukları, veri şemaları, komutlar, durum geçişleri, kalıcılık, hata yolları, 36 doğrulama senaryosu ve dosya bazlı yürütme sırasını içerir. P1 paket seti korundu; P7 kodları tip, lint, 140 otomatik test ve derlemeyle doğrulandı. Teknik rehber 1.8; tarayıcı kontrol sınırları çalışma kaydındadır.

## Mevcut durum

- **Vercel hazırlığı tamam:** Git deposu `SweetieBirdX/Quantura`, import sırasında **Root Directory = web**, Framework = Vite. `web/vercel.json` kurulum/build/dist ve alt rota ayarlarını içerir. Ortam değişkeni gerekmez. [Yayın adımları ve sunum sırası](web/DEPLOY.md). Temiz `npm ci`, 140 test ve üretim build doğrulandı. Canlı Vercel URL'si henüz doğrulanmadı.

- **P1–P7 tamamlandı.** Toplam sekiz paketin yedisi tamam; sıradaki P8 temiz kurulum, son doğrulama ve yayın.
- **Sunum ayarları:** Üst çubuktan metni %100/%125/%150/%200 büyütün, hareketleri azaltın veya tam ekrana geçin. Escape açık pencereyi, sonrasında tam ekranı kapatır. Tercihler açık oturum içindir; yenileme/sıfırlama varsayılana döner. İş ilerlemesi ayrı saklanır. 1366×768, 1920×1080 ve dar ekranlar kontrol edildi.
- Gerekçeli revizyon/ret, v1.1 ve sonraki sürümler, eski kararların korunması ve yeniden onay yolu çalışır. ID ekranında otorite yetki iptali başlatabilir; erişim engelinde geçerli profile dönüş sunulur. İptalin bekleyen işi reddetmesi ve Can'ın kendi erişim/imzasıyla devam etmesi otomatik testte ve tarayıcıda doğrulandı.
- Beş ana ekran, hazır profil ve senaryo seçimleri, teknik şartname/sözleşme ön izlemeleri, parti/koşul başlangıç görünümleri çalışır.
- Yetki belgesi, beş erişim kontrolü, sınırlı bilgi paylaşımı görünümü, sürüme bağlı belge ön izlemesi ve depolama ayrıntıları çalışır.
- Bütünlük kontrolü, ayrı ECDSA/ML-DSA sonuçları, imzalı gönderim, Atlas Savunma ve Proje Otoritesi onayları aynı belge akışına bağlıdır. Son onay kesinleşince şartname yürürlüğe girer ve iş emri üretime hazır olur.
- PARTİ-017 üretimi, hazır kalite raporu, imzalı sevkiyat, fiziksel teslim alma ve teknik kabul çalışır. Kabul kesinleşip üç sözleşme koşulu sağlanınca tek ödeme tetikleme kaydı otomatik oluşur. Sonuç “Sözleşme koşulları sağlandı” olarak gösterilir; finans onayı veya ayrı ödeme akışı yoktur.
- Uygun olmayan kalite raporu sevkiyatı engeller. Gerekçeli teslim reddi korunur; düzeltilmiş teslim yeni deneme olarak yeniden sevk edilir ve miktar iki kez sayılmaz. Sözleşme ve denetim ekranlarından dayanak belgelere/kayıtlara gidilebilir.
- Bekleyen işler profile göre görünür; kurum geçişi aynı belge sürümünü korur. Hatalı içerik ve dört eksik/geçersiz imza seçeneği gönderimi engeller. İmzalar ve kurum kararları sürüm geçmişinde izlenir.
- İlerleme aynı tarayıcıda sürüm kontrollü localStorage ile saklanır. Yenileme bekleyen işlemi devam onayına alır; rol/senaryo seçimi başlangıca döner. Demoyu sıfırla yeni bir oturum başlatır.
- Bozuk kayıtlar kendiliğinden ezilmez. İkinci sekme salt okunur açılır; Web Locks veya saklama kullanılamıyorsa bellek oturumunda çalışılır. Kayıt başka bilgisayara taşınmaz.
- AUDIT filtreleri, olay/karar ayrıntıları, dayanak bağlantıları ve Merkle kayıt doğrulaması çalışır. Yerel kontroller için blok kanıtı gösterilmez. Ağda seçilen işlemin gerekli düğümleri ve altı kayıt adımı izlenir; kesinti sonrası açık devam gerekir.
- Kalıcı şema v4’tür. v1/v2 kayıtları kanıt alanlarıyla genişletilir; v3 kayıtlarının ödeme durumu `awaiting_finance` yerine `triggered` olur. Mevcut iş geçmişi, kimlikler ve v3 kanıtları korunur. Gerçek hash veya ağ servisi eklenmedi.
- Ürünün görünen adı **QUANTURA Demo** olacak.
- Tarayıcıdan bir bağlantıyla açılan, hazır belgeler ve mock verilerle çalışan etkileşimli bir web uygulaması planlanıyor.
- Gerçek private blockchain, Hyperledger ağı, kriptografi, ZK veya ödeme altyapısı kurulmayacak; bu bileşenlerin senaryodaki davranışı temsil edilecek.
- Başlangıç yaklaşımı: ortak uygulama durumu, hazır rol seçimi ve localStorage. Harici DB veya gerçek auth gerekmiyor.
- Önceki kaynak belgeler korunmuştur. Bu belgelerdeki geniş ürün hedefleri, güncel demo için otomatik uygulama gereksinimi sayılmamalıdır.

React + TypeScript + Vite, Tailwind CSS + shadcn/Base UI, Motion, Zustand, React Router, Zod ve SVG kullanılır. Tam sürümler `web/package.json` ve `web/package-lock.json` içinde sabittir. Koyu petrol yeşili gezinme alanı, açık belge yüzeyleri ve yerel Geist fontu P1 tasarımını oluşturur. Hosting Vercel olarak seçildi; canlı URL kontrolü P8'in kalan işidir. Profil seçimi demodaki görünürlüğü değiştirir; gerçek erişim denetimi değildir ve bütün örnek veriler istemci paketindedir.
