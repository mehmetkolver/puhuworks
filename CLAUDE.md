# puhuworks-web (Puhu Software sitesi) — çalışma kuralları

Puhu Software tanıtım sitesi (2026-12-04: marka Puhuworks → Puhu Software; alan adı puhusoftware.com). Astro 7 (statik) + React 19 adacıkları, TypeScript strict. Ayrıntı: README.md.

## Tasarımın kaynağı
- Tek kaynak Puhu Software tasarım sistemi: https://claude.ai/artifact/AWMTw6DMte29oc4u9L1nKj (kopyası `design-system/`).
  Önce `design-system/README.md` okunur ("Kodlama için" bölümü dahil).
- Site tasarımı (masaüstü/tablet/mobil çizimleri): https://claude.ai/artifact/86WGrCaM8LfkMW5KZkedny
- Renk, ölçü, köşe, gölge, süre yalnız token'dan (`var(--…)`). Bileşende ya da sayfada çıplak hex/px renk yazılmaz.
  Yeni bir değer gerekiyorsa önce tasarım sistemine eklenir, sonra `design-system/tokens.json` güncellenip `npm run tokens`.
- Bileşen sınıfları `pw-*` (`src/styles/puhuworks.css`, tasarım sisteminin `components/bundle.css` kopyası). Bu dosya
  elle değiştirilmez; düzeltme tasarım sisteminde yapılıp kopyalanır. Sayfaya özgü kural `src/styles/site.css`.
- Turuncu kullanılmaz; marka rengi `--brand` (koyuda #2F5BFF, açıkta #1B2F5B, 360 Garaj paleti).

## Kurallar
- Metin bileşende yazılmaz: `src/i18n/tr.ts` (referans) ve `en.ts`. Hitap "siz", buton fiille başlar, emoji yok, uzun tire yok.
- Rakamlar yalnız doğrulanabilir kaynaktan (ürünlerin kodu, mağaza metinleri). Uydurma istatistik ya da müşteri yorumu eklenmez.
- Ekranlar gerçek: ürünlerin görsel (golden) testleri ya da mağaza çekimleri. Çizilmiş taslak eklenmez.
- JavaScript yalnız etkileşim gereken yerde (React adacığı, `client:visible`; tema düğmesi `client:load`).
- Kırılmalar kap sorgusu (`@container pw`): 1100 / 960 / 640. Akışkan boyutlar `cqw` ile.
- Telefon/WhatsApp iletişim satırı yok (karar 2026-12-03).
- Logo: C "Halka" (seçildi 2026-12-03): iki göz halkası + gaga, yanında PUHU WORKS (Space Grotesk 600, harf aralığı 0.16em). Yeniden çizilmez, gerilmez, gölge almaz. Renk `--brand`; mavi zeminde beyaz. 32 px altında dolu sürüm (`public/brand/logo-c-mark-small.svg`, favicon).

## Bitti demeden önce
- `npm run build` hatasız (astro check + build).
- 390, 834 ve 1440 genişlikte, iki temada ve iki dilde bakılır: yatay taşma yok (telefon şeridi ve teknoloji şeridi hariç).
- Klavye: sekmeler ← → Home End; her öğede görünür odak; dokunma hedefi ≥44px.
- `prefers-reduced-motion: reduce` açıkken hareket yok.
- Metin/zemin kontrastı iki temada ≥4.5:1 (büyük başlık ≥3:1).
