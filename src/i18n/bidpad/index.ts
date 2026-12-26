/**
 * Bidpad (iOS + Android, sesle teklif ve fatura) sayfaları: gizlilik, kullanım koşulları, destek (2026-12-07).
 * Uygulama 17 dilde olduğu için sayfalar da 17 dilde; metinler <dil>.json içinde (kaynak en.json).
 * Uygulamadaki ve mağaza kayıtlarındaki bağlantılar: /bidpad/<dil>/privacy/, /terms/, /support/
 * (bidpad apps/bidpad/lib/core/legal.dart).
 * Shotday sayfalarının (src/i18n/shotday) düzenini izler. Yasal metindir: değişiklikte avukat görüşü alınır.
 * Metin uygulamanın gerçekte yaptığını anlatır; veri akışı değişirse (bidpad docs/PLAN.md) burası da değişir.
 */
import { COMPANY } from '../legal';

export { COMPANY };

/**
 * Bidpad'in destek adresi: uygulamadaki ve mağaza kayıtlarındaki adresle aynı (support@puhusoftware.com).
 * Sitenin künyesindeki adres farklı olduğu için, Repmore'daki gibi (src/i18n/repmore) burada ayrı tutulur.
 */
export const SUPPORT_EMAIL = 'support@puhusoftware.com';

export interface BSection { h: string; p?: string[]; list?: string[]; company?: boolean }
export interface BDict {
  nav: { privacy: string; terms: string; support: string; language: string; skip: string; updated: string; contact: string; copy: string };
  privacy: { title: string; description: string; kicker: string; h1: string; updated?: string; intro: string; sections: BSection[] };
  terms: { title: string; description: string; kicker: string; h1: string; updated?: string; intro: string; eulaLink: string; sections: BSection[] };
  support: { title: string; description: string; kicker: string; h1: string; intro: string; contactHead: string; contactText: string; faqHead: string; faq: { q: string; a: string[] }[] };
}

/** Uygulamanın dilleri (bidpad apps/bidpad/lib/core/languages.dart). Adresteki kod küçük harf. */
export const BLANGS = [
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

const files = import.meta.glob('./*.json', { eager: true, import: 'default' }) as Record<string, BDict>;

/** Çevirisi hazır diller (derleme yarım çeviriyle de çalışsın). */
export const BAVAILABLE = BLANGS.filter((l) => files[`./${l.code}.json`]);

export function getB(lang: string): BDict {
  return files[`./${lang}.json`] ?? files['./en.json'];
}

export type BPage = 'privacy' | 'terms' | 'support';
export function bpath(lang: string, page: BPage = 'privacy'): string { return `/bidpad/${lang}/${page}/`; }
export function bdir(lang: string): 'rtl' | 'ltr' { return lang === 'ar' ? 'rtl' : 'ltr'; }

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
