# QUANTURA Demo · Vercel yayını

Bu proje React/Vite ile üretilen statik bir uygulamadır. DB, backend, auth servisi veya ortam değişkeni gerektirmez. Yapılandırma `vercel.json` içindedir.

## GitHub üzerinden önerilen yol

Vercel'de **Add New → Project → Import Git Repository** ile `SweetieBirdX/Quantura` reposunu seçin. **Root Directory = web**, **Framework = Vite** seçip Deploy'a basın. Ortam değişkeni gerekmez; diğer ayarlar `web/vercel.json` içinde kayıtlıdır.

Repo: https://github.com/SweetieBirdX/Quantura

## Alternatif: hazır ZIP

1. Projedeki `release/quantura-demo-vercel.zip` dosyasını kullanın.
2. Vercel hesabınızla [Vercel Drop](https://vercel.com/drop) sayfasını açın; ZIP'i yükleyin.
3. Takımı ve proje adını seçip **Deploy** düğmesine basın. ZIP'in kökünde package.json bulunur; kök klasör `.` olmalıdır.
4. Oluşan HTTPS adresini yeni/gizli bir tarayıcı penceresinde açın. Paylaşılacak adres olarak projenin sabit production alan adını kullanın.

Drop kaynak projeyi algılayıp derler. `vercel.json` Vite, kurulum, build, çıktı ve alt rota ayarlarını içerir. [Vercel Drop belgeleri](https://vercel.com/docs/drop)

## Git üzerinden yükleme

Tüm çalışma klasörünü Git'e ekliyorsanız Vercel import ekranında aşağıdaki değerleri seçin. Yalnız ZIP içeriği ayrı repo yapılırsa Root Directory `.` olur.

| Ayar | Değer |
|---|---|
| Root Directory | `web` |
| Framework Preset | Vite |
| Node.js | 22.x |
| Install Command | `npm ci --include=dev` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | Gerekmez |

`package.json` Node 22 ailesini seçer. Vercel bu ailenin kendi desteklediği güncel patch sürümünü kullanır; yerel doğrulama Node 22.16.0/npm 10.9.2 ile yapılmıştır. [Vercel Node sürümleri](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

## Yayın sonrası kısa kontrol

- Ana ekran hazır iki belgeyle açılmalı. Bu yeni adresin tarayıcı kaydı, localhost kaydından ayrıdır.
- `/sign/documents/doc-specification?version=version-spec-1-0` adresini doğrudan açın ve yenileyin. Teknik Şartname ekranı gelmeli.
- `/identity`, `/audit`, `/network`, `/sign/lots/lot-017` ve `/sign/contracts/contract-k17` adresleri yenilemede çalışmalı.
- Ece ile erişim ve bütünlük doğrulaması yapın; imzalı gönderimi başlatın. Ağda kayıt tamamlanınca ana yüklenici onayı beklenmeli.
- Sunum ayarları, profil seçimi ve “Demoyu sıfırla” çalışmalı. Sunuma başlamadan önce sıfırlayın.
- Bağlantıyı Vercel'e giriş yapmamış tarayıcıda da deneyin. Vercel hesap ekranı çıkarsa uygulama açılışı yerine proje Deployment Protection ayarını kontrol edin; sunum kitlesinin production adresine erişebilmesi gerekir.

Alt rota rewrite'ları yalnız uygulamanın identity/sign/audit/network alanlarına uygulanır. Eksik `/assets/...` dosyaları index.html ile maskelenmez. Vite preview bu dosyayı uygulamaz; gerçek Vercel URL'sindeki son kontrol gereklidir. [Vite SPA yayını](https://vercel.com/docs/frameworks/frontend/vite)

## Sunum sırası

1. **Ece:** Teknik Şartname → Erişimi doğrula → Bütünlüğü doğrula → İmzala ve onaya gönder.
2. **Mert:** Aynı belgeye kendi erişimini/bütünlüğünü doğrula → İmzala ve onayla.
3. **Selin:** Aynı belgeye kendi erişimini/bütünlüğünü doğrula → İmzala ve son onayı ver.
4. **Ece:** Tedarik Zinciri → PARTİ-017 → Üretimi tamamla → Raporu doğrula ve imzala → İmzala ve sevkiyatı başlat.
5. **Mert:** Teslim alındı → İmzala ve teslimi kabul et.
6. **Sözleşme:** 3/3 koşul ve otomatik ödeme tetikleme kaydı. Denetimde aynı kayıtların dayanaklarını gösterin.

Her ağ işleminin kesinleşmesini bekleyin. Bilerek kapatılmış bir bağlantı varsa Ağ Görünümü'nden açın ve bekleyen işte “İşleme devam et” seçin. Aynı cihazda ilerleme saklanır; başka bilgisayar ilk kez açtığında başlangıç verisiyle gelir. Hazır belgeler için dosya yüklemek gerekmez.

## Yerel komutlar

Komutları `web` klasöründe çalıştırın:

```sh
npm ci --include=dev
npm run check
npm run build
npm run preview
```

Windows PowerShell komut politikası engellerse `npm` yerine `npm.cmd` kullanın. `dist` derlenmiş çıktıdır; `file://` ile açılmaz. Kaynak ZIP, Vercel'e yüklemek içindir. `release/quantura-demo-static.zip` derlenmiş yedektir; genel statik hosting için ayrıca SPA fallback gerekir.

Yayın URL'si oluşmadan canlı ortam testi tamamlanmış sayılmaz. Yerel doğrulama sonuçları `Project_Resources/QUANTURA-Demo-Calisma-Kaydi.md` dosyasındadır.
