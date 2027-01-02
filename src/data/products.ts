/**
 * Ürün vitrini: görseller ve yerleşim. Metinler src/i18n içinde (prod.<anahtar>), sekme sırası burada ile aynı.
 * Ekranlar uygulamaların kendi görsel (golden) testlerinden ve mağaza çekimlerinden; çizilmiş taslak değil.
 */
export type ProductKey = 'stocky' | 'garaj' | 'servis' | 'bidpad' | 'repmore' | 'shotday' | 'totday';

export interface ProductShape {
  key: ProductKey;
  logos: string[];
  /** Karşı temada çizilir: sayfa koyuysa panel açık. Art arda iki ters panel olmaz. */
  inverse: boolean;
  /** Ürünün kendi sitesi (kartta "siteyi ziyaret et" bağlantısı, 2026-12-03). Yoksa ürün henüz mağazada değildir: kart bağlantı yerine "Yakında" der. */
  url?: string;
  /** Bağlantı ürünün sitesi değil App Store sayfası (Bidpad'in tanıtım sayfası yok, 2026-12-22): düğme "App Store'da gör" der. */
  store?: boolean;
  /** Google Play sayfası (2026-12-24: Bidpad Android'de yayına girdi). Varsa kartta ikinci düğme çıkar. */
  play?: string;
  /** Her sekme ya 2–3 telefon ekranı ya da tek bir web paneli ekranı gösterir. */
  tabs: ({ phones: string[] } | { browser: string })[];
}

/**
 * Görseller tarayıcıda 7 gün önbellekte kalır (public/_headers). Bir ekran değişince eski ziyaretçiler de yenisini
 * görsün diye SURUM artırılır (2: durum çubuğu eklendi; 3: şarj haritası ve talep detayı gerçek çekimle, 2026-12-04).
 */
const SURUM = '3';
const img = (n: string) => `/img/${n}.webp?v=${SURUM}`;

export const PRODUCTS: ProductShape[] = [
  { key: 'stocky', url: 'https://stocky.puhuworks.com/', logos: [img('icon-stocky')], inverse: false, tabs: [
    { browser: img('stocky-web-urunler') }, { browser: img('stocky-web-kasa') }, { phones: [img('stocky-m-home'), img('stocky-m-sell')] } ] },
  { key: 'garaj', url: 'https://360garaj.com/', logos: [img('icon-garaj')], inverse: true, tabs: [
    { phones: [img('g-firm-list'), img('g-firm'), img('g-book')] }, { phones: [img('g-home'), img('g-request'), img('g-vehicle')] }, { phones: [img('g-fleet-panel'), img('g-charging')] } ] },
  { key: 'servis', url: 'https://360garaj.com/', logos: [img('icon-servis')], inverse: false, tabs: [
    { phones: [img('s-panel'), img('s-randevu'), img('s-talepler')] }, { phones: [img('s-kabul-formu'), img('s-is-emri'), img('s-kalite-kontrol')] }, { phones: [img('s-kasa'), img('s-kampanyalar')] } ] },
  // Bidpad ve Repmore (iOS + Android, 2026-12-22): ekranlar uygulamaların kendi görsel test altyapısıyla, örnek veriyle, Türkçe.
  { key: 'bidpad', url: 'https://apps.apple.com/tr/app/id6844194589', store: true,
    play: 'https://play.google.com/store/apps/details?id=com.puhusoftware.bidpad', logos: [img('icon-bidpad')], inverse: true, tabs: [
    { phones: [img('bp-sesle-teklif'), img('bp-duzenleyici'), img('bp-gonder')] }, { phones: [img('bp-home'), img('bp-belgeler'), img('bp-odemeler')] }, { phones: [img('bp-raporlar'), img('bp-masraflar')] } ] },
  { key: 'repmore', url: 'https://puhusoftware.com/repmore/', logos: [img('icon-repmore')], inverse: false, tabs: [
    { phones: [img('rm-home'), img('rm-aktif-antrenman'), img('rm-dinlenme')] }, { phones: [img('rm-rekor-kutlama'), img('rm-ozet'), img('rm-plaka')] }, { phones: [img('rm-ilerleme'), img('rm-programlar'), img('rm-hareket-detay')] } ] },
  // Shotday (iOS + Android, 2026-12-06): ekranlar glp1-app görsel test altyapısıyla, uygulamanın örnek verisiyle.
  { key: 'shotday', url: 'https://puhusoftware.com/shotday/', logos: [img('icon-shotday')], inverse: true, tabs: [
    { phones: [img('sd-bugun'), img('sd-igne-kaydet')] }, { phones: [img('sd-bolgeler'), img('sd-gecmis')] }, { phones: [img('sd-ilerleme'), img('sd-beslenme')] } ] },
  // Totday (iOS + Android, 2027-01-02): mağazada değil, yayına girince url / store / play eklenir. Ekranlar uygulamanın görsel test altyapısıyla, Türkçe örnek veriyle.
  { key: 'totday', logos: [img('icon-totday')], inverse: false, tabs: [
    { phones: [img('td-bugun'), img('td-akis'), img('td-aile')] }, { phones: [img('td-emzirme'), img('td-biberon'), img('td-uyku')] }, { phones: [img('td-egilimler'), img('td-buyume'), img('td-rapor')] } ] },
];

/** Açılıştaki üç telefon (süs). */
export const HERO_SCREENS = [img('stocky-m-home'), img('g-home'), img('s-panel')];

export const TECH = ['Flutter', 'Dart', 'Riverpod', 'React 19', 'React Router', 'TypeScript', 'NestJS', 'Astro', 'Tailwind', 'Vite', 'OpenAPI', 'Kubernetes', 'Playwright', 'Vitest', 'RevenueCat', 'Firebase', 'OpenStreetMap'];
