# Rebrand: Auto RepAI → AISiteVolt

Durum tarihi: 2026-08-15 (ikinci tur). Bu dosya yeni bir oturumun işi sıfırdan
çözmeden devam edebilmesi için yazıldı.

## Karar

Marka **Auto RepAI** → **AISiteVolt**. Domain **aisitevolt.com** (alındı, Natro'da).

Neden: "Auto RepAI" herkeste *auto repair* (oto tamir) çağrışımı yapıyordu.

Elenen adaylar ve nedenleri — tekrar gündeme gelmesin diye:

| Aday | Neden elendi |
|---|---|
| AIQuill | QuillBot — 35M kullanıcılı AI yazma aracı |
| AIDynamo | Dynamo AI — $30M yatırımlı AI şirketi |
| AIPageSmith | pagesmith.ai — SEO **ve GEO** odaklı AI site kurucusu, tam bizim alanımız |
| AISiteSmith | dört ayrı web tasarım ajansı kullanıyor |
| AIWebWright | Microsoft Research'ün Webwright AI framework'ü |
| AIPostForge | postforge.co — AI içerik platformu |
| AISiteMill | "content mill" SEO'da aşağılayıcı terim |
| AISitePower | AIPower'ın kopyası gibi durur |
| *Press ile biten her şey | WordPress marka politikası yasaklıyor, WP.org reddeder |
| AIPilcrow | **Yedek.** aipilcrow.com hâlâ boş. ¶ hazır logo veriyor ama duyan yazamıyor ve sahada 4 ajans var |

## Yapıldı

- **Vercel domain**: `aisitevolt.com` + `www` → `autorepai-website` projesi
  (takım `emrahsineklis-projects`, proje `prj_XLYkpjaorVC26xApFZuVBJSQUVs6`)
- **Site metni**: 484 değişim / 38 dosya / 10 dil. Build yeşil, **prod'a çıkıldı**.
- **Marka işareti**: eski anahtar+alev logosu (tam kaçtığımız oto-tamir görseli)
  şimşek ile değişti. `logo.svg`, `logo.png`, `favicon.svg`, `favicon.ico`,
  `apple-touch-icon.png`, `og-image.svg/.png` üretildi. `favicon.ico`,
  `apple-touch-icon.png` ve `og-image.png` zaten **hiç yoktu** — layout onları
  referans ediyordu, 404 veriyorlardı; artık var.
- **Plugin kaynağı**: 246 değişim / 69 dosya. `php -l` temiz.
- **WP.org görselleri**: `wporg-assets/` ikon 128/256 ve banner 1544x500 / 772x250
  yeni markayla yeniden üretildi (eski düzen korunarak).
- **Freemius**: ürün başlığı `Auto RepAI` → `AISiteVolt` (API ile, 200).
- **Dokümanlar**: 124 değişim / 37 dosya, logo + favicon yenilendi, build yeşil.
- **Ekran görüntüleri**: 41 görselin hepsi yeniden çekildi (aşağıda yöntem).

## DNS ve yayın — TAMAMLANDI

NS `ns1/ns2.vercel-dns.com`'a geçti, domain 4 dakikada canlıya çıktı. Sırayla:

1. `aisitevolt.com` 200 döndüğü doğrulandı.
2. `OLD_DOMAIN_REDIRECT=1` (production) + redeploy. Doğrulandı, yol koruyor:
   `autorepai.com/geo` → 308 → `aisitevolt.com/geo`, `www` dahil.
3. `doc` CNAME → `emrahsinekli.github.io` Vercel DNS'e eklendi, ardından
   `.\deploy.ps1 -CustomDomain`. GitHub sertifikayı ~1 dakikada kesti.

**`vercel env add`'e değeri `echo` ile verme** — sona satır sonu ekliyor ve
`"1\n" !== "1"` olduğu için redirect sessizce doğmuyor. `next.config.ts` artık
`.trim()` ile karşılaştırıyor, ama tuzak `env add` kullanan her yerde geçerli.

## Kullanıcının yapması gereken (kod dışı)

- **support@aisitevolt.com** posta kutusu/yönlendirmesi kurulmalı — site ve
  plugin artık bu adresi gösteriyor.
- **Freemius ürün ikonu** panelden değiştirilmeli (API'de karşılığı yok);
  yükleyeceğin dosya: `autorepai-website/public/logo.png`.
- **`doc.autorepai.com` artık 404.** GitHub Pages tek özel alan adı destekliyor,
  yeni alana geçince eskisi düştü; yayınlanmış plugin sürümlerinde ve WP.org
  readme'sinde bu adrese link var. Kurtarmak istersen: `autorepai.com` hâlâ Natro
  NS'inde, oradan `doc` kaydını `76.76.21.21`'e (Vercel) çevir — sonra Next
  tarafına `doc.autorepai.com` → `doc.aisitevolt.com` host yönlendirmesi eklenir.

## 2.12.0 yayınlandı (2026-08-15)

WP.org **trunk r3648532**, **tags/2.12.0 r3648533** — listede `AISiteVolt`
2.12.0 görünüyor. Freemius tag **144666**, `release_mode: released`.
(Freemius'ta `is_released: false` normaldir — yayınlanmış 2.11.x etiketleri de
aynı görünüyor; belirleyici alan `release_mode`.)

Çalıştırılan kapılar — hepsi yeşil:

- `build-free.ps1`: safety scan + class-resolution temiz, `is_premium => false`
- Kanıt grep'i: premium sınıf sızıntısı 0, `<?php?>` tuzağı 0, lisans kodu 0
  (`isPro` eşleşmeleri `isProcessing` değişkeninden — yanlış pozitif)
- `svn status trunk`: yalnızca `M`, tek bir eklenen/silinen dosya yok
- **Plugin Check her iki derlemede** "No errors found"
- Ücretsiz derlemenin 12 admin sayfası: ölümcül hata yok, eklenti JS hatası yok
- Premium taraf 30 demo videosunda gerçek AI üretimiyle baştan sona gezildi
- Yayınlanan etiket doğrulandı: premium modüllerin ve 7 premium sağlayıcının
  hiçbiri yok, `includes/licensing/` yok

**E2E paketleri çalıştırılamadı** — eski oturumun scratchpad'inde kalmışlar ve
sadece bir kısmı duruyor. Kullanıcı bunu bilerek yayına almamı istedi.

## Kalan iş

1. **YouTube** — 30 yeni demo videosu çekildi (`OneDrive/Desktop/aisitevolt-videos/`),
   kanala yüklenmesi ve eski 17 videonun açıklamalarının güncellenmesi gerekiyor.
2. **Facebook** sayfası.

## Ekran görüntüleri nasıl çekildi (41 adet, tamamlandı)

Studio'nun kendi `take_screenshot`'ı localhost'a bağlanamıyor (curl 1.2 sn'de 200
dönerken navigasyon 30 sn'de zaman aşımına uğruyor). Onun yerine Studio'nun
kurduğu Playwright chromium'u `playwright-core` ile doğrudan sürdüm:

```
exe: C:/Users/emrah/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe
```

- **Site (12) + docs (18) + social-card**: premium kaynak + `AUTORE82_DEV_MODE`,
  1440 genişlikte çekilip **x=160'tan kırpıldı** (1280x860). Eski görsellerin
  çerçevelemesi buydu — sol admin menüsü görünmüyor, üstteki "Store coming soon"
  etiketi yarım kalıyor. Kırpmayı atlarsan tüm setin kompozisyonu değişir.
- **WP.org (10)**: `build-free.ps1` ile **ücretsiz** derleme kurulup, dev-mode
  mu-plugin'i geçici kapatılarak 1440x900 tam ekran (menü dahil) çekildi.
  Ücretsiz sürümden çekilmesi şart — WP.org listesi "Available in Pro" /
  "Upgrade to Pro" rozetlerini göstermeli, yoksa listeleme yanıltıcı olur.
  `screenshot-6` = AI Visibility sayfası, llms.txt bölümüne `offset: 1100`.
- Çekimden sonra premium kaynak ve dev-mode geri yüklendi.

Freemius'un eski ürün adı veritabanında önbelleklenmişti ve ekranlarda gri bir
etiket olarak çıkıyordu; `wp option delete fs_accounts fs_api_cache` ile temizlendi.
Pro özellikleri lisanstan değil `AUTORE82_DEV_MODE`'dan geldiği için bu güvenli.

## Değiştirme kuralları — TUZAKLAR VAR

Değişecek:

```
Auto RepAI      → AISiteVolt
AutoRepAI       → AISiteVolt
autorepai.com   → aisitevolt.com
doc.autorepai.com → doc.aisitevolt.com
Auto Repair     → Content Repair   (özellik etiketi, marka değil)
```

**Değişmeyecek — bunlara dokunma:**

- `auto-repai-ai-content-generator` — WordPress.org slug'ı ve text domain,
  **kalıcı**, değiştirilemez. Plugin kaynağında 2423 yerde geçiyor. URL eski
  kalır, sadece görünen ad değişir.
- `autore82` / `autore82_*` — plugin'in PHP önek'i. Değiştirmek her kullanıcının
  kayıtlı ayarını ve veritabanı kaydını bozar.
- `auto-repair` (tireli, küçük harf) — dosya adları (`auto-repair.php`,
  `class-auto-repair.php`), enqueue handle'ları ve sitedeki
  `/shots/auto-repair.png`. Ana plugin dosyasını yeniden adlandırmak mevcut
  kurulumlarda eklentiyi devre dışı bırakır.
- `window.AutoRepAICost` — JS global'i.
- `<!-- AutoRepAI Audio Player -->` — **yazı içeriğine gömülen işaretçi**.
  `class-admin.php` bunu regex ile arayıp siliyor; adını değiştirmek eski
  yazılardaki oynatıcıları yetim bırakır.
- `autoRepair` — sitedeki çeviri anahtarı, marka değil.
- Freemius: slug `autorepai`, plan adı `autorepaiprofessional` — makine adları,
  lisans kontrolünü kırar. Sadece ürün **başlığı** değişti.
- `autorepai-website`, `autorepai-docs` — Vercel/GitHub proje adları, iç isimler.
  `autorepai-docs` aynı zamanda GitHub Pages baseUrl'ü.
- Docs rota slug'ları `/content-tools/auto-repair` — değişirse linkler 404.

## WP.org görünen adı

```
AISiteVolt - AI Content, GEO, llms.txt & Local AI (Ollama)
```

Anahtar kelime kuyruğu bilerek korundu — REBRAND.md'nin ilk turunda önerilen
"AI Content Generator, Rewriter, Chatbot & SEO" kuyruğu Tags satırıyla
uyuşmuyordu, marka değişirken sıralamayı da riske atmanın anlamı yok.
"WordPress" ve "Press" ada konamaz (marka politikası). Slug değişmez.
