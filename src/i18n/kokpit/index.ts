/**
 * Kokpit (macOS uygulaması) sayfaları: tanıtım, gizlilik, kullanım koşulları, destek (2026-12-04).
 * Uygulama 14 dilde olduğu için bu sayfalar da 14 dilde; sitenin geri kalanı tr/en.
 * Metinler <dil>.json içinde (kaynak tr.json). Yasal metindir: değişiklikte avukat görüşü alınır.
 * Uygulamadaki bağlantılar: /kokpit/<dil>/privacy/, /terms/, /support/ (Kokpit Purchases.swift).
 */
import { COMPANY } from '../legal';

export { COMPANY };

export interface KSection { h: string; p?: string[]; list?: string[]; company?: boolean }
export interface KDict {
  nav: { home: string; privacy: string; terms: string; support: string; language: string; by: string; skip: string; updated: string; back: string; contact: string; copy: string };
  landing: {
    title: string; description: string; kicker: string; h1: string; lead: string; badge: string; shotCaption: string;
    featuresHead: string; features: { icon: string; h: string; p: string }[];
    howHead: string; how: { h: string; p: string }[]; reqHead: string; req: string[];
  };
  privacy: { title: string; description: string; kicker: string; h1: string; intro: string; sections: KSection[] };
  terms: { title: string; description: string; kicker: string; h1: string; intro: string; eulaLink: string; sections: KSection[] };
  support: { title: string; description: string; kicker: string; h1: string; intro: string; contactHead: string; contactText: string; faqHead: string; faq: { q: string; a: string[] }[] };
}

/** Uygulamanın dilleriyle aynı sıra (Kokpit Localization.swift). */
export const KLANGS = [
  { code: 'tr', native: 'Türkçe', og: 'tr_TR' }, { code: 'en', native: 'English', og: 'en_US' }, { code: 'de', native: 'Deutsch', og: 'de_DE' },
  { code: 'fr', native: 'Français', og: 'fr_FR' }, { code: 'es', native: 'Español', og: 'es_ES' }, { code: 'it', native: 'Italiano', og: 'it_IT' },
  { code: 'nl', native: 'Nederlands', og: 'nl_NL' }, { code: 'pt', native: 'Português', og: 'pt_BR' }, { code: 'ru', native: 'Русский', og: 'ru_RU' },
  { code: 'uk', native: 'Українська', og: 'uk_UA' }, { code: 'pl', native: 'Polski', og: 'pl_PL' }, { code: 'id', native: 'Bahasa Indonesia', og: 'id_ID' },
  { code: 'vi', native: 'Tiếng Việt', og: 'vi_VN' }, { code: 'ar', native: 'العربية', og: 'ar_AR' },
] as const;
export type KLang = (typeof KLANGS)[number]['code'];

const files = import.meta.glob('./*.json', { eager: true, import: 'default' }) as Record<string, KDict>;

/** Çevirisi hazır diller (derleme yarım çeviriyle de çalışsın). */
export const KAVAILABLE = KLANGS.filter((l) => files[`./${l.code}.json`]);

export function getK(lang: string): KDict {
  return files[`./${lang}.json`] ?? files['./en.json'] ?? files['./tr.json'];
}

export type KPage = '' | 'privacy' | 'terms' | 'support';
export const KPAGES: KPage[] = ['', 'privacy', 'terms', 'support'];
export function kpath(lang: string, page: KPage = ''): string { return `/kokpit/${lang}/${page ? page + '/' : ''}`; }
export function kdir(lang: string): 'rtl' | 'ltr' { return lang === 'ar' ? 'rtl' : 'ltr'; }

/** Künye etiketleri (sözlük dışı, kısa ve sabit). */
const COMPANY_LABELS: Record<string, [string, string, string]> = {
  tr: ['Adres', 'Vergi dairesi ve numarası', 'E-posta'], en: ['Address', 'Tax office and number', 'Email'],
  de: ['Adresse', 'Finanzamt und Steuernummer', 'E-Mail'], fr: ['Adresse', 'Centre des impôts et numéro fiscal', 'E-mail'],
  es: ['Dirección', 'Oficina tributaria y número fiscal', 'Correo electrónico'], it: ['Indirizzo', 'Ufficio delle imposte e codice fiscale', 'E-mail'],
  nl: ['Adres', 'Belastingkantoor en -nummer', 'E-mail'], pt: ['Endereço', 'Repartição fiscal e número', 'E-mail'],
  ru: ['Адрес', 'Налоговая инспекция и номер', 'Эл. почта'], uk: ['Адреса', 'Податкова інспекція та номер', 'Ел. пошта'],
  pl: ['Adres', 'Urząd skarbowy i numer podatkowy', 'E-mail'], id: ['Alamat', 'Kantor pajak dan nomor pajak', 'Email'],
  vi: ['Địa chỉ', 'Cơ quan thuế và mã số thuế', 'Email'], ar: ['العنوان', 'مكتب الضرائب والرقم الضريبي', 'البريد الإلكتروني'],
};
export function companyLines(lang: string): string[] {
  const [a, t, e] = COMPANY_LABELS[lang] ?? COMPANY_LABELS.en;
  return [COMPANY.name, `${a}: ${COMPANY.address}`, `${t}: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`, `${e}: ${COMPANY.email}`];
}

/** Apple Standart EULA (abonelik koşullarında bağlantı verilir). */
export const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
