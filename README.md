# Puhu Software web sitesi

Puhu Software'in tanıtım sitesi (eski adı Puhuworks). Astro 7 + React adacıkları; Türkçe (`/`) ve İngilizce (`/en/`), koyu ve açık tema.
Tasarımın tek kaynağı **Puhu Software tasarım sistemi**dir (claude.ai/artifact/AWMTw6DMte29oc4u9L1nKj); bu depodaki
`design-system/` klasörü onun kopyasıdır.

## Çalıştırma

```bash
npm install
cp .env.example .env      # iletişim formu adresi ve e-posta
npm run dev               # http://localhost:4321
npm run build             # tip denetimi + statik derleme → dist/
npm run preview           # derlenmiş siteyi yerelde aç
```

Çıktı tamamen statiktir (`dist/`).

## Yayın (Cloudflare Pages, 2026-12-03)

- Proje `puhuworks` (Cloudflare, mehmetkolver hesabı); bu depoya GitHub uygulamasıyla bağlı.
  Derleme: `npm run build` → `dist`, `NODE_VERSION=22`; `PUBLIC_CONTACT_*` değişkenleri Pages ayarlarında.
- `main` → canlı: `puhusoftware.com` (ana adres, canonical) ve geçiş süresince `puhuworks.com`; ikisinde de `www` → apex 301.
- 2026-12-04: marka Puhu Software, alan adı puhusoftware.com (Metunic, DNS Cloudflare). puhuworks.com kademeli bırakılacak; `puhuworks.com/app-ads.txt` AdMob için yerinde kalmalı.
  Öteki dallar önizleme alır: `<dal>.puhuworks.pages.dev`.
- `*.pages.dev` Türkiye'de erişilemiyor; önizleme `onizleme.puhuworks.com` üzerinden açılır
  (`public/_headers` o adı arama motorlarına kapatır).
- Geri dönüş: Pages → Deployments → önceki yayın → Rollback.
- `public/app-ads.txt` AdMob doğrulaması içindir, silinmez.
- İletişim formu Stocky API'sinin `POST /site-contact` ucuna gider (stocky-backend `docs/site-contact-sozlesme.md`).

## Klasörler

| Yol | Ne |
| --- | --- |
| `design-system/` | Tasarım sisteminin kopyası: `tokens.json` (tek kaynak), `README.md` (marka kitabı ve kodlama kuralları), `bundle.js` ve `index.d.ts` (bileşen başvurusu). |
| `src/styles/tokens.css` | `design-system/tokens.json`'dan üretilir: `npm run tokens`. Elle düzenlenmez. |
| `src/styles/puhuworks.css` | Tasarım sisteminin bileşen stilleri (`components/bundle.css`'in birebir kopyası). |
| `src/styles/site.css` | Sayfaya özgü birkaç düzen kuralı (hero, bant, SSS genişliği). |
| `src/i18n/tr.ts`, `en.ts` | Bütün metinler. Türkçe referans tiptir; İngilizcede eksik/fazla anahtar derleme hatasıdır. |
| `src/data/products.ts` | Ürün vitrini: hangi sekmede hangi ekranlar. |
| `src/components/*.astro` | Sayfa bölümleri (JavaScript yüklemez). |
| `src/components/react/*.tsx` | Etkileşimli adacıklar: `ProductTabs`, `Faq`, `ContactForm`, `ThemeSwitch`. |
| `public/img/` | Gerçek ürün ekranları ve simgeler (WebP). |

## Tema

- Kök `<html data-theme="dark|light">`. Varsayılan koyu; seçim `localStorage` (`pw-theme`) içinde saklanır ve sayfa
  boyanmadan önce uygulanır (parlama yok).
- Ters ürün panelleri (`data-inverse`) her zaman sayfanın karşı temasında çizilir; tema değişince `Base.astro`'daki
  `__pwSetTheme` onları da günceller. Renk tanımı ayrıca yazılmaz: `tokens.css`'teki `[data-theme]` blokları yeter.

## Yayından önce

- [x] **Logo**: C "Halka" seçildi ve uygulandı: `src/components/Logo.astro`, `public/favicon.svg` (küçük boy dolu sürüm), `public/apple-touch-icon.png`, `public/og/`. Logo dosyaları `public/brand/logo-c-*.svg`.
- [x] **Paylaşım görseli**: `public/og/og-tr.jpg`, `og-en.jpg` (1200×630); `Base.astro` Open Graph ve Twitter kartı etiketlerini dile göre verir.
- [x] **E-posta**: `PUBLIC_CONTACT_EMAIL=support@puhuworks.com` (Pages ayarlarında).
- [ ] **Form**: `PUBLIC_CONTACT_ENDPOINT=https://inventory-api.puhuworks.com/site-contact` ayarlı; Stocky ucu canlıya çıkınca çalışır.
- [x] **Alan adı**: `astro.config.mjs` → `site: https://puhuworks.com`.
- [ ] Mojly ekranları İngilizce mağaza çekimi; Türkçe çekim gelince `public/img/mj-*.webp` değiştirilir.
