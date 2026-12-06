/**
 * Ürün vitrini: görseller ve yerleşim. Metinler src/i18n içinde (prod.<anahtar>), sekme sırası burada ile aynı.
 * Ekranlar uygulamaların kendi görsel (golden) testlerinden ve mağaza çekimlerinden; çizilmiş taslak değil.
 */
export type ProductKey = 'stocky' | 'garaj' | 'servis' | 'kokpit' | 'shotday';

export interface ProductShape {
  key: ProductKey;
  logos: string[];
  /** Karşı temada çizilir: sayfa koyuysa panel açık. Art arda iki ters panel olmaz. */
  inverse: boolean;
  /** Ürünün kendi sitesi (kartta "siteyi ziyaret et" bağlantısı, 2026-12-03). */
  url: string;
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
  // Kokpit (macOS, 2026-12-04): ekranlar uygulamanın kendisi, kurgusal örnek verilerle (Atlas, Nimbus).
  { key: 'kokpit', url: 'https://puhusoftware.com/kokpit/', logos: [img('icon-kokpit')], inverse: true, tabs: [
    { browser: img('k-ofis') }, { browser: img('k-panel') }, { browser: img('k-kurulum') } ] },
  // Shotday (iOS + Android, 2026-12-06): ekranlar glp1-app görsel test altyapısıyla, uygulamanın örnek verisiyle.
  { key: 'shotday', url: 'https://puhusoftware.com/shotday/', logos: [img('icon-shotday')], inverse: false, tabs: [
    { phones: [img('sd-bugun'), img('sd-igne-kaydet')] }, { phones: [img('sd-bolgeler'), img('sd-gecmis')] }, { phones: [img('sd-ilerleme'), img('sd-beslenme')] } ] },
];

/** Açılıştaki üç telefon (süs). */
export const HERO_SCREENS = [img('stocky-m-home'), img('g-home'), img('s-panel')];

export const TECH = ['Flutter', 'Dart', 'Riverpod', 'React 19', 'React Router', 'TypeScript', 'NestJS', 'Astro', 'Tailwind', 'Vite', 'OpenAPI', 'Kubernetes', 'Playwright', 'Vitest', 'RevenueCat', 'Firebase', 'OpenStreetMap'];
