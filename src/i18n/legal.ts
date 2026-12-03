/**
 * Gizlilik (KVKK aydınlatma) sayfası, 404 ve alt bilgi metinleri (2026-12-03).
 *
 * Kimlik bilgileri Stocky künyesiyle aynı (stocky-backend src/constants/company.constants.ts):
 * şahıs işletmesi, ticari unvan ve MERSİS yok. Metin formun gerçekte yaptığını anlatır:
 * kayıt tutulmaz, mesaj yalnız destek kutusuna gider, IP maskelenir, sayaçlar bellek içi.
 * Yasal metindir: değişiklikte avukat görüşü alınır.
 */
import type { Lang } from './index';

export const COMPANY = {
  name: 'Mehmet Kolver (Puhu Software)',
  address: 'Millet Mah. Koçaslan Sk. A Blok HHC Akgün Sitesi No: 15A İç Kapı No: 29, Yıldırım / Bursa, Türkiye',
  taxOffice: 'Yıldırım Vergi Dairesi',
  taxNo: '5750542755',
  email: 'support@puhuworks.com',
} as const;

export const LEGAL_PATHS: Record<Lang, string> = { tr: '/gizlilik/', en: '/en/privacy/' };

export interface LegalSection { h: string; p?: string[]; list?: string[] }

interface LegalDict {
  footer: { privacy: string };
  form: { privacyLink: string };
  privacy: { title: string; description: string; kicker: string; updated: string; intro: string; sections: LegalSection[]; back: string };
  notFound: { title: string; h: string; p: string; home: string };
}

const tr: LegalDict = {
  footer: { privacy: 'Gizlilik' },
  form: { privacyLink: 'Aydınlatma metni' },
  privacy: {
    title: 'Gizlilik ve KVKK aydınlatma metni · Puhu Software',
    description: 'puhusoftware.com iletişim formunda hangi kişisel verilerin, hangi amaçla ve ne kadar süre işlendiğini anlatan aydınlatma metni.',
    kicker: 'Gizlilik',
    updated: 'Son güncelleme: 3 Aralık 2026',
    intro: 'Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) md. 10 ve AB Genel Veri Koruma Tüzüğü (GDPR) md. 13 uyarınca puhusoftware.com sitesini ve iletişim formunu kullandığınızda kişisel verilerinizin nasıl işlendiğini açıklar.',
    sections: [
      { h: 'Veri sorumlusu', list: [
        `${COMPANY.name}`,
        `Adres: ${COMPANY.address}`,
        `Vergi dairesi ve numarası: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`,
        `E-posta: ${COMPANY.email}`,
      ] },
      { h: 'Hangi verileri işliyoruz?', list: [
        'İletişim formunda yazdıklarınız: adınız, e-posta adresiniz, seçtiğiniz proje türü ve mesajınız.',
        'Gönderimle birlikte gelen teknik bilgiler: IP adresinizin maskelenmiş hâli (son bölümü gizlenir), ülke bilgisi ve tarayıcı bilgisi.',
        'Size e-postayla yazışırsak bu yazışmaların içeriği.',
      ], p: ['Formdan özel nitelikli kişisel veri istemiyoruz; mesajınıza bu tür bilgiler yazmamanızı rica ederiz.'] },
      { h: 'Hangi amaçla ve hangi hukuki sebeple?', list: [
        'Talebinize dönüş yapmak, ilk görüşmeyi planlamak ve teklif hazırlamak: KVKK md. 5/2-c (bir sözleşmenin kurulmasıyla doğrudan ilgili olması), GDPR md. 6/1-b.',
        'Formun kötüye kullanımını ve istenmeyen gönderimleri önlemek: KVKK md. 5/2-f (meşru menfaat), GDPR md. 6/1-f.',
      ], p: ['Verilerinizi pazarlama listelerine eklemiyor, satmıyor ve reklam amacıyla kullanmıyoruz.'] },
      { h: 'Verileriniz nasıl ve nerede işlenir?', p: [
        'Form gönderildiğinde bilgileriniz bir veritabanına kaydedilmez; yalnızca destek kutumuza (support@puhuworks.com) e-posta olarak iletilir. Kötüye kullanımı önlemek için IP adresiniz, gün sonunda sıfırlanan bir sayaçta yalnızca sunucu belleğinde tutulur.',
        'Bu işlem için şu hizmet sağlayıcılarından yararlanırız: Cloudflare, Inc. (sitenin barındırılması ve ağ güvenliği), Hetzner Online GmbH (formu işleyen sunucu, Almanya) ve Apple Inc. (iCloud e-posta hizmeti). Site yazı tipleri Google Fonts üzerinden yüklenir; bu sırada IP adresiniz Google’a iletilir.',
        'Bu sağlayıcıların bir kısmı yurt dışındadır. Yurt dışına aktarım KVKK md. 9 uyarınca standart sözleşmeler ya da aktarımın talebinize dönüş yapabilmemiz için zorunlu olması gibi kanuni hâllere dayanır.',
      ] },
      { h: 'Ne kadar süre saklıyoruz?', p: [
        'Form e-postaları ve yazışmalar, talebiniz sonuçlandıktan sonra en geç 2 yıl saklanır; teklif sözleşmeye dönüşürse ilgili mevzuattaki saklama süreleri uygulanır. Süre dolduğunda silinir. Bellekteki sayaçlar her gün sıfırlanır.',
      ] },
      { h: 'Çerezler ve cihazınızda saklananlar', p: [
        'Site izleme ya da reklam çerezi kullanmaz. Açık/koyu tema seçiminiz yalnızca kendi tarayıcınızda (localStorage) saklanır ve bize gönderilmez. Cloudflare, ağ güvenliği için zorunlu teknik çerezler kullanabilir.',
      ] },
      { h: 'Haklarınız', p: [
        'KVKK md. 11 ve GDPR uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini, silinmesini ya da işlemenin kısıtlanmasını isteme, itiraz etme ve zarara uğramanız hâlinde giderim talep etme haklarına sahipsiniz.',
        `Başvurularınızı ${COMPANY.email} adresine ya da yukarıdaki posta adresine iletebilirsiniz; en geç 30 gün içinde yanıtlarız. Kişisel Verileri Koruma Kurulu’na ya da bulunduğunuz AB ülkesinin denetim makamına şikâyette bulunma hakkınız saklıdır.`,
      ] },
    ],
    back: 'Ana sayfaya dön',
  },
  notFound: { title: 'Sayfa bulunamadı · Puhu Software', h: 'Bu sayfa burada değil.', p: 'Aradığınız adres taşınmış ya da hiç var olmamış olabilir.', home: 'Ana sayfaya dön' },
};

const en: LegalDict = {
  footer: { privacy: 'Privacy' },
  form: { privacyLink: 'Privacy notice' },
  privacy: {
    title: 'Privacy notice · Puhu Software',
    description: 'Which personal data the puhusoftware.com contact form processes, why, and for how long.',
    kicker: 'Privacy',
    updated: 'Last updated: 3 December 2026',
    intro: 'This notice explains how your personal data is processed when you use puhusoftware.com and its contact form, in line with the EU General Data Protection Regulation (GDPR) Art. 13 and Turkish Law No. 6698 on the Protection of Personal Data (KVKK) Art. 10.',
    sections: [
      { h: 'Controller', list: [
        `${COMPANY.name}`,
        `Address: ${COMPANY.address}`,
        `Tax office and number: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`,
        `Email: ${COMPANY.email}`,
      ] },
      { h: 'What we process', list: [
        'What you write in the contact form: your name, email address, the project type you pick and your message.',
        'Technical data sent with it: a masked version of your IP address (the last part is hidden), your country and your browser details.',
        'The content of any email conversation we have with you.',
      ], p: ['We do not ask for special categories of personal data; please do not include such information in your message.'] },
      { h: 'Why, and on what legal basis', list: [
        'To reply to your request, plan a first call and prepare a quote: GDPR Art. 6(1)(b), KVKK Art. 5/2-c.',
        'To prevent abuse of the form and unwanted submissions: GDPR Art. 6(1)(f) (legitimate interest), KVKK Art. 5/2-f.',
      ], p: ['We do not add your details to marketing lists, sell them or use them for advertising.'] },
      { h: 'How and where your data is processed', p: [
        'When you send the form, your details are not stored in a database; they are only forwarded as an email to our support inbox (support@puhuworks.com). To prevent abuse, your IP address is kept only in server memory, in a counter that resets every day.',
        'We use these service providers: Cloudflare, Inc. (site hosting and network security), Hetzner Online GmbH (the server that handles the form, Germany) and Apple Inc. (iCloud email). The site’s fonts load from Google Fonts, which sends your IP address to Google.',
        'Some of these providers are outside Turkey and the EU. Such transfers rely on standard contractual clauses or on the transfer being necessary to answer your request.',
      ] },
      { h: 'How long we keep it', p: [
        'Form emails and conversations are kept for up to 2 years after your request is closed; if a quote becomes a contract, the statutory retention periods apply. They are then deleted. In-memory counters reset daily.',
      ] },
      { h: 'Cookies and what is stored on your device', p: [
        'The site uses no tracking or advertising cookies. Your light/dark theme choice is stored only in your own browser (localStorage) and is never sent to us. Cloudflare may set strictly necessary technical cookies for network security.',
      ] },
      { h: 'Your rights', p: [
        'You have the right to access, rectify and erase your data, to restrict or object to its processing, and to data portability where applicable, as well as the rights under KVKK Art. 11.',
        `Send requests to ${COMPANY.email} or to the postal address above; we reply within 30 days. You may also complain to your local supervisory authority in the EU or to the Turkish Personal Data Protection Authority.`,
      ] },
    ],
    back: 'Back to home',
  },
  notFound: { title: 'Page not found · Puhu Software', h: 'This page isn’t here.', p: 'The address may have moved, or it may never have existed.', home: 'Back to home' },
};

export function getLegal(lang: Lang): LegalDict { return lang === 'en' ? en : tr; }
