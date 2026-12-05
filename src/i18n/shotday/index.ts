/**
 * Shotday (iOS + Android, GLP-1 iğne takibi) sayfaları: tanıtım, gizlilik, kullanım koşulları, destek (2026-12-05).
 * Uygulama 17 dilde olduğu için bu sayfalar da 17 dilde; metinler <dil>.json içinde (kaynak tr.json).
 * Mağaza kayıtlarındaki ve uygulamadaki bağlantılar: /shotday/<dil>/privacy/, /terms/, /support/.
 * Kokpit sayfalarının (src/i18n/kokpit) düzenini izler. Yasal metindir: değişiklikte avukat görüşü alınır.
 */
import { COMPANY } from '../legal';

export { COMPANY };

export interface SSection { h: string; p?: string[]; list?: string[]; company?: boolean }
export interface SDict {
  nav: { home: string; privacy: string; terms: string; support: string; language: string; by: string; skip: string; updated: string; back: string; contact: string; copy: string };
  landing: {
    title: string; description: string; kicker: string; h1: string; lead: string; badge: string; shotCaption: string;
    featuresHead: string; features: { icon: string; h: string; p: string }[]; note: string;
  };
  privacy: { title: string; description: string; kicker: string; h1: string; intro: string; sections: SSection[] };
  terms: { title: string; description: string; kicker: string; h1: string; intro: string; eulaLink: string; sections: SSection[] };
  support: { title: string; description: string; kicker: string; h1: string; intro: string; contactHead: string; contactText: string; faqHead: string; faq: { q: string; a: string[] }[] };
}

/** Uygulamanın dilleriyle aynı sıra (shotday apps/glp1/lib/core/languages.dart). Adresteki kod küçük harf. */
export const SLANGS = [
  { code: 'tr', native: 'Türkçe', og: 'tr_TR' }, { code: 'en', native: 'English (US)', og: 'en_US' },
  { code: 'de', native: 'Deutsch', og: 'de_DE' }, { code: 'ar', native: 'العربية', og: 'ar_AR' },
  { code: 'zh-hans', native: '简体中文', og: 'zh_CN' }, { code: 'zh-hant', native: '繁體中文', og: 'zh_TW' },
  { code: 'fr', native: 'Français', og: 'fr_FR' }, { code: 'nl', native: 'Nederlands', og: 'nl_NL' },
  { code: 'hr', native: 'Hrvatski', og: 'hr_HR' }, { code: 'ja', native: '日本語', og: 'ja_JP' },
  { code: 'ko', native: '한국어', og: 'ko_KR' }, { code: 'pl', native: 'Polski', og: 'pl_PL' },
  { code: 'pt', native: 'Português (Brasil)', og: 'pt_BR' }, { code: 'cs', native: 'Čeština', og: 'cs_CZ' },
  { code: 'es', native: 'Español', og: 'es_ES' }, { code: 'sv', native: 'Svenska', og: 'sv_SE' },
  { code: 'it', native: 'Italiano', og: 'it_IT' },
] as const;
export type SLang = (typeof SLANGS)[number]['code'];

/** hreflang: Çince yazı alt etiketiyle. */
export function hreflang(code: string): string {
  return code === 'zh-hans' ? 'zh-Hans' : code === 'zh-hant' ? 'zh-Hant' : code;
}

const files = import.meta.glob('./*.json', { eager: true, import: 'default' }) as Record<string, SDict>;

/** Çevirisi hazır diller (derleme yarım çeviriyle de çalışsın). */
export const SAVAILABLE = SLANGS.filter((l) => files[`./${l.code}.json`]);

export function getS(lang: string): SDict {
  return files[`./${lang}.json`] ?? files['./en.json'] ?? files['./tr.json'];
}

export type SPage = '' | 'privacy' | 'terms' | 'support';
export function spath(lang: string, page: SPage = ''): string { return `/shotday/${lang}/${page ? page + '/' : ''}`; }
export function sdir(lang: string): 'rtl' | 'ltr' { return lang === 'ar' ? 'rtl' : 'ltr'; }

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
  return [COMPANY.name, `${a}: ${COMPANY.address}`, `${t}: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`, `${e}: ${COMPANY.email}`];
}

/** Apple Standart EULA (abonelik koşullarında bağlantı verilir). */
export const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
