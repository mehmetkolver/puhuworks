# Puhuworks

Puhuworks; mobil uygulama, web platformu ve yapay zeka çözümlerini tasarımdan yayına tek ekiple üreten bir yazılım stüdyosu. Bu sistem stüdyonun kendi yüzeylerini (web sitesi, teklif, sunum, sosyal görsel) kurar. Ürünlerin (Stocky, 360 Garaj, 360 Garaj Servis+, Mojly) kendi tasarım sistemleri ayrıdır; burada yalnız tanıtılırken nasıl görünecekleri tanımlıdır.

Adı Türkçe "puhu" (puhu kuşu, baykuş) kelimesinden gelir: gece çalışan, dikkatli bakan. Görsel dil bundan türer: derin gece zemini, keskin mavi bir "göz", sakin ve net bir düzen. Renkler stüdyonun amiral ürünü 360 Garaj'ın paletinden gelir (`garaj360_ui` GarajPalette), böylece site ve ürün aynı dili konuşur.

## İlkeler

1. **Kanıt, iddia değil.** Her ürün gerçek ekran görüntüsüyle ve kaynağı belli rakamlarla anlatılır. Uydurma istatistik, sahte müşteri yorumu, "%300 büyüme" yok.
2. **Tek ana eylem.** Her görünümde bir dolu `brand` buton var ve o hep iletişime götürür.
3. **Sakin hareket.** Hareket bilgi taşır (beliriş, geçiş, durum); süs döngüsü yalnız rozet noktası ve teknoloji şeridi. Hareketi azalt açıkken hepsi durur.
4. **İki tema, iki dil.** Koyu tema varsayılan; her bileşen açık temada da 4.5:1'i geçer. Metinler Türkçe ve İngilizce eşit özenle yazılır.

## Ses ve içerik

- Hitap "siz"; sıcak ama kısa. Örnek: "Aklınızdaki projeyi konuşalım."
- Başlıklar cümle düzeninde: "Kendi ürünlerimiz", her kelime büyük değil.
- Buton fiille başlar, sonucu söyler: "Ücretsiz keşif görüşmesi al", "Mesajı gönder".
- Güven notları kısa ve doğru: "İlk görüşme ücretsiz · Taahhüt yok".
- Teknik ayrıntı kalite kanıtı olarak verilir ama jargon boğmaz: önce fayda ("İnternet kesilse de satış sürer"), sonra nasıl ("çevrimdışı kuyruk").
- Emoji kullanılmaz. Uzun tire yerine nokta ya da virgül.
- İngilizce metin çeviri gibi değil, yerinde yazılır: "Let's talk", "Book a free discovery call".

## Renk

- Zemin `bg`, kartlar `surface`, iç kutular `surface-2`. Kartlar gölgesizdir; ayrım `line` kenarıyla.
- Marka dolgusu `brand`: koyu temada 360 Garaj mavisi #2F5BFF, açık temada 360 Garaj laciverti #1B2F5B; üstünde metin daima beyaz `on-brand` (5.17:1 ve 13:1). Hover koyuda bir ton koyu (#2448E0), açıkta parlak mavi (#2F5BFF).
- Vurgu METNİ `accent`: koyuda #7FA6FF (360 Garaj'ın seçili sekme rengi), açıkta #2448E0. Açık temada lacivert vurgu ana metinden ayırt edilmediği için metinde parlak mavi kullanılır.
- Turuncu kullanılmaz.
- `inverse` blok sayfada bir ritim kırıcıdır: öne çıkan ürün paneli veya AI sohbet kartı. Arka arkaya iki inverse blok olmaz.
- Ürün panelleri sırayla `surface` ve ters (karşı tema) zemin alır: Stocky, 360 Garaj (ters), Servis+, Mojly (ters). Ters panel karşı temanın bütün token'larını yerel olarak tanımlar; içindeki bileşenler değişmeden doğru renge geçer.
- Durum renkleri (`success`, `danger`) yalnız form durumunda.
- Gradyan yok (mor-mavi yıkama, renkli halo). Tek "ışık" butonun `shadow-glow` hover'ıdır.

## Tipografi

- Başlık ailesi **Space Grotesk** (500–700), gövde **Inter** (400–600); ikisi de Google Fonts'tan.
- Ölçek 16px tabanlı, ~1.25 oranında, 4px'e yuvarlanmış: 13 · 14 · 16 · 19 · 24 · 40 · 56 · 64 · 96.
- Büyük başlıklar akışkandır; her `clamp()` 390px ile 1440px kap genişliği arasındaki doğrudan hesaplanır: `eğim = (max − min) / 1050`, `kesişim = min − eğim × 390`.

| Stil | 390px | 1440px | clamp |
| --- | --- | --- | --- |
| display-xl | 42 | 89 | `clamp(42px, 24.7px + 4.45cqw, 89px)` |
| display | 36 | 64 | `clamp(36px, 25.6px + 2.67cqw, 64px)` |
| h2 | 32 | 56 | `clamp(32px, 23.1px + 2.29cqw, 56px)` |
| h3 | 30 | 40 | `clamp(30px, 26.3px + 0.95cqw, 40px)` |
| body-lg | 17 | 19 | `clamp(17px, 16.3px + 0.19cqw, 19px)` |

- Başlık harf aralığı eksi (−0.02em … −0.045em, boy büyüdükçe daha sıkı); gövde 0. Satır uzunluğu gövdede ≤ 62ch.
- Rakam vurgusu `numeral` stilinde, accent renginde.

## Boşluk ve düzen

- 4px taban: `space-1` (4) … `space-32` (128).
- İçerik `container` 1240px; kenar boşluğu masaüstü `space-6` (24), mobil `space-5` (20).
- Bölüm dikey dolgusu akışkan: `clamp(64px, 40.2px + 6.1cqw, 128px)` → 390'da 64, 960'ta 99, 1440'ta 128.
- Kart ızgarası `pw-grid4` (`space-4` boşluk): 4 sütun → 1100 altında 2 → 640 altında 1.
- Ürün paneli: başlık ve maddeler iki sütun (1.05fr / 1fr), 960 altında üst üste; sekme sahnesi metin + ekran (0.8fr / 1.2fr), 1100 altında üst üste.
- Kırılmalar kap sorgusudur (`@container pw`), ekran genişliği değil: `bp-lg` 1100, `bp-md` 960, `bp-sm` 640. Ne değiştiği tokens.json `breakpoint` notlarında. Akışkan boyutlar da `cqw` (kap genişliği) ile hesaplanır, böylece bileşen dar bir sütunda da doğru boyda durur.

## Yüzey, köşe, gölge

- Köşeler içten dışa büyür: alan `radius-md` 14 → ikon kutusu 16 → SSS `radius-lg` 20 → kart `radius-xl` 28 → panel `radius-2xl` 40. Buton, etiket, sekme hep `radius-pill`.
- İç içe köşe kuralı: iç köşe = dış köşe − dolgu (28px kart, 12px dolgu → 16px iç).
- Gölge yalnız iki yerde: cihaz çerçevesi (`shadow-float`) ve birincil buton hover (`shadow-glow`).

## Hareket

| Token | Değer | Nerede |
| --- | --- | --- |
| `dur-fast` | 160ms | hover, basma |
| `dur-base` | 280ms | sekme, görsel geçişi, akordeon |
| `dur-reveal` | 700ms | kaydırınca beliriş (28px yukarı + solma) |
| `dur-marquee` | 40s | teknoloji şeridi turu |

- Eğri `ease-out` (cubic-bezier(0.22, 1, 0.36, 1)) girişler için, `ease-in-out` geçişler için.
- Beliriş tarayıcı destekliyorsa kaydırmaya bağlıdır (`animation-timeline: view()`), desteklemiyorsa yüklemede bir kez oynar.
- Hero başlığı kelime kelime, 60ms arayla belirir; cihazlar hafifçe süzülür (6s, 10px). Sonsuz hareket bunlar ve şerit dışında yok.
- `prefers-reduced-motion: reduce` → tüm animasyon ve geçişler kapanır.

## İkonografi

- 24×24, `fill none`, `stroke currentColor`, `stroke-width 2`, yuvarlak uç ve birleşim (Feather/Lucide çizgisi). Boylar 16 / 20 / 24.
- İkon kutusu 52px, 16px köşe; yumuşak (surface-2 + accent) ya da dolu (brand + on-brand).
- Ürün ikonları ürünün kendi uygulama simgesidir (`assets/Urunler`); yeniden çizilmez, gerilmez.

## Logo

Puhuworks logosu henüz yok. Geçici işaret: ink kutu içinde iki `brand` mavisi nokta ("baykuş gözleri") + küçük harf "puhuworks" yazısı, Space Grotesk 700. Logo gelince bu bölüm ve kapak güncellenir.

## Erişilebilirlik

- Metin her temada ≥4.5:1 (büyük başlık ≥3:1), kontrol kenarı ≥3:1; değerler tokens.json usage notlarında.
- Dokunma hedefi ≥44px. Gerçek `<a>`, `<button>`, `<label>`. İkon butonlarda `aria-label`.
- Odak her öğede görünür: 2px `focus`, 3px ofset.

## Ürün vitrini kalıbı

Her ürün aynı iskelettedir, böylece dört ürün yan yana kıyaslanır:

1. Başlık: uygulama simgesi (56px), ad (h3), bir satırlık konum (accent), giriş paragrafı, teknoloji etiketleri.
2. Sağda üç madde: fayda başlığı + bir cümle.
3. Sekmeler (en çok 3): her sekme bir kullanım hikâyesi; panelde başlık, açıklama, 3 madde ve 2–3 gerçek ekran.
4. Altta üç rakam; hepsi koddan ya da mağaza metninden doğrulanabilir (dil sayısı, test dosyası sayısı, hizmet türü).

## Kodlama için

Bu bölüm yazılım ekibi içindir. Sistem çerçeveden bağımsızdır: token'lar CSS değişkeni, bileşen stilleri düz CSS, bileşen mantığı derleme gerektirmeyen React.

### Dosyalar

| Dosya | Ne |
| --- | --- |
| `tokens.json` | Tek kaynak: renk (koyu/açık), tipografi, boşluk, köşe, gölge, süre, eğri, kırılma. |
| `tokens.css` | `tokens.json`'dan üretilir (bu sayfa yazar): `:root, [data-theme="dark"]` ve `[data-theme="light"]` blokları, `--space-*`, `--radius-*`, `--font-display`, `--font-sans`. Elle düzenlenmez. |
| `components/bundle.css` | Bütün bileşen ve düzen sınıfları (`pw-*`). Çıplak renk içermez, yalnız token değişkeni kullanır. |
| `components/bundle.js` | React bileşenleri, `window.Puhuworks` altında (React 18+). |
| `components/index.d.ts` | Her bileşenin prop tipleri. TypeScript'e taşırken başlangıç noktası. |
| `components/<Ad>/README.md` | Kullanım kuralları ve kod örneği. |
| `assets/` | Ürün simgeleri ve gerçek ekranlar. |

### Kurulum

1. Yazı tipleri (Google Fonts): `Inter:wght@400;500;600` ve `Space Grotesk:wght@500;600;700`, `display=swap`.
2. `tokens.css`, ardından `bundle.css`.
3. Kök: `<html data-theme="dark">` (varsayılan koyu) ve içerik `<div class="pw-root">` içinde. `pw-root` kap sorgusu kökü olduğu için zorunlu.
4. Tema değişimi: `data-theme` değerini `dark` ↔ `light` yapmak yeter; kullanıcının seçimi saklanabilir, ilk açılışta `prefers-color-scheme` okunabilir.
5. Ters panel: bir bölüme karşı temanın `data-theme` değerini vermek yeter (`ProductPanel inverse pageTheme`). Ayrı renk tanımı yok.

### React

```jsx
const { Header, PhoneFan, ProductPanel, ContactBand } = window.Puhuworks; // ya da index.d.ts ile kendi modülünüze taşıyın
<div className="pw-root">
  <Header links={links} lang={lang} onLangChange={setLang} theme={theme} onThemeChange={setTheme} cta={{ label: 'Projeni konuşalım', href: '#iletisim' }} />
  <ProductPanel inverse pageTheme={theme} {...garaj} />
  <ContactBand title="Aklınızdaki projeyi konuşalım." email={EMAIL} types={types} onSubmit={send} />
</div>
```

Next.js / Vite projesinde: `bundle.js` içindeki her bileşen bağımsız bir işlevdir; aynı adla `.tsx` dosyalarına taşınıp `index.d.ts` tipleri eklenir. React dışı bir yığında (Astro, düz HTML) sınıf adları ve DOM yapısı önizlemelerdekiyle birebir kullanılır.

### Bileşen haritası (sayfa sırası)

`Header` → hero (`Badge`, `pw-h1`, `pw-lead`, `Button` ×2, `PhoneFan`) → `ProofStrip` → `Marquee` → hizmetler (`SectionHeader split`, `ServiceCard` ×4) → ürünler (`SectionHeader`, `ProductPanel` ×4: Stocky, 360 Garaj ters, Servis+, Mojly ters) → kalite (`QualityGrid`) → süreç (`StepCard` ×4) → `ContactBand` → `Faq` → `Footer`.

### Kabul ölçütleri

- Her metin/zemin eşleşmesi iki temada ≥4.5:1 (büyük başlık ≥3:1), kontrol kenarı ≥3:1. Değerler tokens.json usage notlarında.
- Dokunma hedefi ≥44px; klavyeyle her öğeye ulaşılır, odak halkası görünür; sekmeler ← → ile gezilir.
- 390, 834 ve 1440 genişlikte yatay taşma yok (bilinçli kaydırma şeritleri hariç: telefonlar, teknoloji şeridi).
- `prefers-reduced-motion: reduce` açıkken hiçbir şey hareket etmez.
- Görseller WebP, telefonda `loading="lazy"`; hero görselleri hemen yüklenir.

### Yayından önce eksik (tasarım dışı)

- Logo yok: `Logo` bileşeni geçici işaret çizer; logo gelince yalnız o değişir.
- E-posta adresi verilmedi: `ContactBand email` boş kalırsa doğrudan iletişim satırı gizlenir.
- Form gönderimi: `ContactBand onSubmit` bir e-posta servisine ya da API'ye bağlanmalı; hata olunca kullanıcıya e-postayı gösterir.
- Mojly ekranları İngilizce mağaza çekimi; Türkçe çekim gelince `assets/Ekranlar` güncellenir.
