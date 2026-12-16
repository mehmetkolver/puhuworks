/**
 * Repmore (iOS + Android, antrenman kaydı) sayfaları: tanıtım, gizlilik, kullanım koşulları, destek (2026-12-07).
 * Şimdilik yalnız İngilizce (en.json; kaynağı repmore deposunda docs/yasal/en.json). Uygulama 17 dilde, ama
 * çevirisi olmayan dilde İngilizce sayfayı açar (repmore apps/repmore/lib/core/app_config.dart, legalLanguages).
 * Yeni dil eklemek için <dil>.json koymak yeter; RAVAILABLE dosyası olan dilleri kendisi bulur.
 * Uygulamadaki ve mağaza kayıtlarındaki bağlantılar: /repmore/<dil>/privacy/, /terms/, /support/; mağaza
 * kayıtlarındaki tanıtım adresi /repmore/en/ (sayfa yokken 404 veriyordu, App Store incelemesi bu adresi açar).
 * Bidpad sayfalarının (src/i18n/bidpad) düzenini izler. Yasal metindir: değişiklikte avukat görüşü alınır.
 */
import { COMPANY } from '../legal';

export { COMPANY };

/**
 * Repmore'un destek adresi: mağaza kayıtlarındaki adresle aynı (App Store ve Play'de support@puhusoftware.com).
 * Sitenin künyesindeki adres farklı olduğu için burada ayrı tutulur; metindeki "the email address above" bunu gösterir.
 */
export const SUPPORT_EMAIL = 'support@puhusoftware.com';

/** Tanıtım sayfasındaki özellik simgeleri (src/components/Icon.astro adları). */
export type IconName = 'pen' | 'spark' | 'bell' | 'chart' | 'mail' | 'lock' | 'check' | 'phone' | 'web' | 'users' | 'globe';

export interface RSection { h: string; p?: string[]; list?: string[]; company?: boolean }
export interface RDict {
  nav: { home: string; privacy: string; terms: string; support: string; language: string; skip: string; updated: string; contact: string; copy: string };
  landing: {
    title: string; description: string; kicker: string; h1: string; lead: string; badge: string; shotCaption: string;
    featuresHead: string; features: { icon: IconName; h: string; p: string }[]; note: string;
  };
  privacy: { updated?: string; title: string; description: string; kicker: string; h1: string; intro: string; sections: RSection[] };
  terms: { updated?: string; title: string; description: string; kicker: string; h1: string; intro: string; eulaLink: string; sections: RSection[] };
  support: { title: string; description: string; kicker: string; h1: string; intro: string; contactHead: string; contactText: string; faqHead: string; faq: { q: string; a: string[] }[] };
}

/** Uygulamanın dilleri (repmore apps/repmore/lib/l10n). Adresteki kod küçük harf. */
export const RLANGS = [
  { code: 'en', native: 'English (US)', og: 'en_US' }, { code: 'es', native: 'Español', og: 'es_ES' },
  { code: 'ar', native: 'العربية', og: 'ar_AR' }, { code: 'cs', native: 'Čeština', og: 'cs_CZ' },
  { code: 'de', native: 'Deutsch', og: 'de_DE' }, { code: 'fr', native: 'Français', og: 'fr_FR' },
  { code: 'hr', native: 'Hrvatski', og: 'hr_HR' }, { code: 'it', native: 'Italiano', og: 'it_IT' },
  { code: 'ja', native: '日本語', og: 'ja_JP' }, { code: 'ko', native: '한국어', og: 'ko_KR' },
  { code: 'nl', native: 'Nederlands', og: 'nl_NL' }, { code: 'pl', native: 'Polski', og: 'pl_PL' },
  { code: 'pt', native: 'Português (Brasil)', og: 'pt_BR' }, { code: 'sv', native: 'Svenska', og: 'sv_SE' },
  { code: 'tr', native: 'Türkçe', og: 'tr_TR' }, { code: 'zh-hans', native: '简体中文', og: 'zh_CN' },
  { code: 'zh-hant', native: '繁體中文', og: 'zh_TW' },
] as const;

/** hreflang: Çince yazı alt etiketiyle. */
export function hreflang(code: string): string {
  return code === 'zh-hans' ? 'zh-Hans' : code === 'zh-hant' ? 'zh-Hant' : code;
}

const files = import.meta.glob('./*.json', { eager: true, import: 'default' }) as Record<string, RDict>;

/** Çevirisi hazır diller (derleme yarım çeviriyle de çalışsın). */
export const RAVAILABLE = RLANGS.filter((l) => files[`./${l.code}.json`]);

export function getR(lang: string): RDict {
  return files[`./${lang}.json`] ?? files['./en.json'];
}

/** Boş ad tanıtım sayfasıdır (/repmore/<dil>/). */
export type RPage = '' | 'privacy' | 'terms' | 'support';
export function rpath(lang: string, page: RPage = ''): string { return `/repmore/${lang}/${page ? page + '/' : ''}`; }
export function rdir(lang: string): 'rtl' | 'ltr' { return lang === 'ar' ? 'rtl' : 'ltr'; }

/** Künye etiketleri (sözlük dışı, kısa ve sabit). */
const COMPANY_LABELS: Record<string, [string, string, string]> = {
  tr: ['Adres', 'Vergi dairesi ve numarası', 'E-posta'], en: ['Address', 'Tax office and number', 'Email'],
  de: ['Adresse', 'Finanzamt und Steuernummer', 'E-Mail'], ar: ['العنوان', 'مكتب الضرائب والرقم الضريبي', 'البريد الإلكتروني'],
  'zh-hans': ['地址', '税务机关及税号', '电子邮件'], 'zh-hant': ['地址', '稅務機關及稅號', '電子郵件'],
  fr: ['Adresse', 'Centre des impôts et numéro fiscal', 'E-mail'], nl: ['Adres', 'Belastingkantoor en -nummer', 'E-mail'],
  hr: ['Adresa', 'Porezni ured i porezni broj', 'E-pošta'], ja: ['住所', '税務署および納税者番号', 'メール'],
  ko: ['주소', '관할 세무서 및 사업자 번호', '이메일'], pl: ['Adres', 'Urząd skarbowy i numer podatkowy', 'E-mail'],
  pt: ['Endereço', 'Repartição fiscal e número', 'E-mail'], cs: ['Adresa', 'Finanční úřad a daňové číslo', 'E-mail'],
  es: ['Dirección', 'Oficina tributaria y número fiscal', 'Correo electrónico'], sv: ['Adress', 'Skattekontor och skattenummer', 'E-post'],
  it: ['Indirizzo', 'Ufficio delle imposte e codice fiscale', 'E-mail'],
};
export function companyLines(lang: string): string[] {
  const [a, t, e] = COMPANY_LABELS[lang] ?? COMPANY_LABELS.en;
  return [COMPANY.name, `${a}: ${COMPANY.address}`, `${t}: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`, `${e}: ${SUPPORT_EMAIL}`];
}

/** Apple Standart EULA (abonelik koşullarında bağlantı verilir). */
export const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
