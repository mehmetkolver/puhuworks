/**
 * Yapılandırılmış veri (schema.org JSON-LD), 2026-12-03 SEO turu.
 * Yalnız doğrulanabilir bilgiler: künye (src/i18n/legal.ts COMPANY), canlı ürün adresleri, sayfadaki SSS.
 * Puan, yorum ya da fiyat YAZILMAZ (uydurma veri yok; Google bunu cezalandırır).
 */
import type { Lang } from '../i18n';
import { getDict, pathFor } from '../i18n';
import { COMPANY } from '../i18n/legal';

const SITE = 'https://puhuworks.com';

export function homeJsonLd(lang: Lang): object {
  const t = getDict(lang);
  const url = new URL(pathFor(lang), SITE).href;
  const org = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE}/#org`,
    name: 'Puhuworks',
    legalName: COMPANY.name,
    url: SITE,
    logo: `${SITE}/apple-touch-icon.png`,
    image: `${SITE}/og/og-${lang}.jpg`,
    email: COMPANY.email,
    description: t.meta.description,
    address: { '@type': 'PostalAddress', streetAddress: 'Millet Mah. Koçaslan Sk. A Blok HHC Akgün Sitesi No: 15A İç Kapı No: 29', addressLocality: 'Yıldırım', addressRegion: 'Bursa', addressCountry: 'TR' },
    areaServed: [{ '@type': 'Country', name: 'Turkey' }, { '@type': 'Place', name: 'Europe' }, { '@type': 'Place', name: 'Worldwide' }],
    availableLanguage: ['tr', 'en'],
    knowsAbout: ['Mobile app development', 'Flutter', 'iOS', 'Android', 'Web development', 'React', 'AI integration', 'UI/UX design', 'MVP development'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: COMPANY.email, availableLanguage: ['Turkish', 'English'] },
    makesOffer: [t.svc.s1, t.svc.s2, t.svc.s3, t.svc.s4].map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.h, description: s.p } })),
  };
  const apps = [
    { name: 'Stocky', url: 'https://stocky.puhuworks.com/', category: 'BusinessApplication', os: 'iOS, Android, Web' },
    { name: '360 Garaj', url: 'https://360garaj.com/', category: 'LifestyleApplication', os: 'iOS, Android, Web' },
    { name: 'Mojly', url: 'https://play.google.com/store/apps/details?id=com.mojly.mojly', category: 'EntertainmentApplication', os: 'iOS, Android' },
  ].map((a) => ({ '@type': 'SoftwareApplication', name: a.name, url: a.url, applicationCategory: a.category, operatingSystem: a.os, author: { '@id': `${SITE}/#org` } }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'WebSite', '@id': `${SITE}/#site`, url: SITE, name: 'Puhuworks', inLanguage: ['tr', 'en'], publisher: { '@id': `${SITE}/#org` } },
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: t.meta.title, description: t.meta.description, inLanguage: lang, isPartOf: { '@id': `${SITE}/#site` }, about: { '@id': `${SITE}/#org` } },
      ...apps,
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: lang, mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}
