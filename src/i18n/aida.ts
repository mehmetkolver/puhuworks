/**
 * Aida (com.app.AidaDietAssistant) gizlilik ve hesap silme sayfaları (2026-12-04).
 *
 * Aida yayından kaldırıldı; eski sayfalar kapatılan aida-be.puhuworks.com alt alan adındaydı ve
 * Google Play bu adresleri "DNS adı bulunamadı" diye işaretledi. Bu sayfalar Play Console'daki
 * gizlilik politikası ve hesap silme adreslerinin yeni yeridir; adresleri değiştirmeyin.
 * Metin hizmetin bugünkü durumunu anlatır: sunucular kapalı, sunucudaki veriler silindi.
 * Yasal metindir: değişiklikte avukat görüşü alınır.
 */
import type { Lang } from './index';
import { COMPANY, type LegalSection } from './legal';

export type AidaPage = 'privacy' | 'deletion';

export const AIDA_PATHS: Record<AidaPage, Record<Lang, string>> = {
  privacy: { tr: '/aida/gizlilik/', en: '/en/aida/privacy/' },
  deletion: { tr: '/aida/hesap-silme/', en: '/en/aida/account-deletion/' },
};

interface AidaDoc { title: string; description: string; kicker: string; h1: string; updated: string; intro: string; sections: LegalSection[]; back: string }

const APP = 'Aida: AI Calorie Counter, Diet';
const PKG = 'com.app.AidaDietAssistant';

const tr: Record<AidaPage, AidaDoc> = {
  privacy: {
    title: 'Aida gizlilik politikası · Puhu Software',
    description: 'Aida: AI Calorie Counter, Diet uygulamasının kişisel verileri nasıl işlediğini ve hizmetin bugünkü durumunu anlatan gizlilik politikası.',
    kicker: APP,
    h1: 'Aida gizlilik politikası',
    updated: 'Son güncelleme: 4 Aralık 2026',
    intro: `Bu metin, ${COMPANY.name} tarafından geliştirilen ${APP} mobil uygulamasının (Google Play paket adı ${PKG}) kişisel verileri nasıl işlediğini, 6698 sayılı KVKK md. 10 ve AB Genel Veri Koruma Tüzüğü (GDPR) md. 13 uyarınca açıklar.`,
    sections: [
      { h: 'Hizmetin durumu', p: [
        'Aida yeni kullanıcılara kapatıldı ve uygulama mağazalarından kaldırıldı. Uygulamanın sunucuları kapatıldı. Uygulama artık yeni kişisel veri toplamıyor ve sunucuya veri göndermiyor; cihazınızda kalan kopya, sunucu gerektiren özellikleri çalıştıramaz.',
      ] },
      { h: 'Veri sorumlusu', list: [
        `${COMPANY.name}`,
        `Adres: ${COMPANY.address}`,
        `Vergi dairesi ve numarası: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`,
        `E-posta: ${COMPANY.email}`,
      ] },
      { h: 'Hizmet sürerken hangi veriler işlendi?', list: [
        'Hesap bilgileri: e-posta adresiniz ve oturum açma ile doğrulama için gereken bilgiler.',
        'Uygulamaya kendiniz girdiğiniz bilgiler: öğün, kalori ve hedef kayıtları gibi beslenme bilgileri ve yapay zekâ analizi için gönderdiğiniz içerik.',
        'Abonelik durumu. Ödemeleri Google Play ya da Apple işler; kart bilgileriniz bize ulaşmaz.',
      ], p: ['Uygulama ile sunucu arasındaki veriler aktarım sırasında şifrelendi.'] },
      { h: 'Hangi amaçla ve hangi hukuki sebeple?', list: [
        'Hesabınızı oluşturmak ve yönetmek, uygulamanın özelliklerini sunmak ve aboneliğinizi tanımak: KVKK md. 5/2-c (sözleşmenin ifası), GDPR md. 6/1-b.',
      ] },
      { h: 'Silme ve saklama', p: [
        'Hizmet sonlandırılırken sunucular kapatıldı ve sunucularda tutulan hesap ve uygulama verileri silindi. Bu verilerin bizde saklanan bir kopyası yoktur.',
        'Cihazınızda yerel olarak kalan veriler uygulamayı kaldırdığınızda silinir. Google Play ve Apple’ın tuttuğu satın alma kayıtları o şirketlerin kendi gizlilik politikalarına tabidir.',
        'Hesap silme talebi için ayrıntılar Aida hesap ve veri silme sayfasındadır.',
      ] },
      { h: 'Haklarınız', p: [
        'KVKK md. 11 ve GDPR uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini ya da silinmesini isteme, işlemeye itiraz etme ve zarara uğramanız hâlinde giderim talep etme haklarına sahipsiniz.',
        `Başvurularınızı ${COMPANY.email} adresine ya da yukarıdaki posta adresine iletebilirsiniz; en geç 30 gün içinde yanıtlarız. Kişisel Verileri Koruma Kurulu’na ya da bulunduğunuz AB ülkesinin denetim makamına şikâyette bulunma hakkınız saklıdır.`,
      ] },
    ],
    back: 'Ana sayfaya dön',
  },
  deletion: {
    title: 'Aida hesap ve veri silme · Puhu Software',
    description: 'Aida: AI Calorie Counter, Diet kullanıcıları hesaplarının ve verilerinin silinmesini buradan talep edebilir.',
    kicker: APP,
    h1: 'Aida hesap ve veri silme',
    updated: 'Son güncelleme: 4 Aralık 2026',
    intro: `Bu sayfa, ${COMPANY.name} tarafından geliştirilen ${APP} uygulamasının (Google Play paket adı ${PKG}) kullanıcılarının hesaplarını ve ilişkili verilerini nasıl sildirebileceğini anlatır.`,
    sections: [
      { h: 'Hizmetin durumu', p: [
        'Aida yayından kaldırıldı ve sunucuları kapatıldı. Sunucularda tutulan bütün hesaplar ve ilişkili veriler silindi. Verilerinizin silinmesi için ayrıca bir şey yapmanız gerekmez.',
      ] },
      { h: 'Yine de silme talebinde bulunmak isterseniz', list: [
        `${COMPANY.email} adresine “Aida hesap silme” konulu bir e-posta gönderin.`,
        'E-postada Aida hesabınızda kullandığınız e-posta adresini belirtin.',
        'Talebinizi en geç 30 gün içinde yanıtlar, size ait kalan veri olmadığını ya da kalan veriyi sildiğimizi yazılı olarak bildiririz.',
      ] },
      { h: 'Silinen veriler', list: [
        'Hesap bilgileri: e-posta adresi ve oturum açma ile doğrulama bilgileri.',
        'Uygulamaya girdiğiniz öğün, kalori ve hedef kayıtları ile yapay zekâ analizi için gönderdiğiniz içerik.',
        'Abonelik durumuna ilişkin kayıtlar.',
      ] },
      { h: 'Saklanan veriler ve süreler', list: [
        'Aida hesaplarına ait bizde saklanan veri yoktur.',
        'Silme talebi için bize gönderdiğiniz e-posta, talebiniz sonuçlandıktan sonra en geç 2 yıl saklanır ve ardından silinir.',
        'Google Play ve Apple’ın tuttuğu satın alma kayıtları o şirketlerin politikalarına tabidir. Süren bir aboneliğiniz varsa Google Play’de Ödemeler ve abonelikler bölümünden ya da Apple hesabınızın Abonelikler bölümünden iptal edebilirsiniz.',
        'Cihazınızda kalan veriler uygulamayı kaldırdığınızda silinir.',
      ] },
    ],
    back: 'Ana sayfaya dön',
  },
};

const en: Record<AidaPage, AidaDoc> = {
  privacy: {
    title: 'Aida privacy policy · Puhu Software',
    description: 'How Aida: AI Calorie Counter, Diet processes personal data, and the current status of the service.',
    kicker: APP,
    h1: 'Aida privacy policy',
    updated: 'Last updated: 4 December 2026',
    intro: `This policy explains how the ${APP} mobile app (Google Play package ${PKG}), developed by ${COMPANY.name}, processes personal data, in line with the EU General Data Protection Regulation (GDPR) Art. 13 and Turkish Law No. 6698 (KVKK) Art. 10.`,
    sections: [
      { h: 'Status of the service', p: [
        'Aida is closed to new users and has been removed from the app stores. Its servers have been shut down. The app no longer collects new personal data or sends data to a server; a copy left on your device cannot run features that need the server.',
      ] },
      { h: 'Controller', list: [
        `${COMPANY.name}`,
        `Address: ${COMPANY.address}`,
        `Tax office and number: ${COMPANY.taxOffice}, ${COMPANY.taxNo}`,
        `Email: ${COMPANY.email}`,
      ] },
      { h: 'What was processed while the service ran', list: [
        'Account data: your email address and the details needed to sign in and verify your account.',
        'Information you entered in the app: nutrition records such as meals, calories and goals, and the content you sent for AI analysis.',
        'Subscription status. Payments are handled by Google Play or Apple; your card details never reach us.',
      ], p: ['Data sent between the app and the server was encrypted in transit.'] },
      { h: 'Why, and on what legal basis', list: [
        'To create and manage your account, provide the app’s features and recognise your subscription: GDPR Art. 6(1)(b), KVKK Art. 5/2-c.',
      ] },
      { h: 'Deletion and retention', p: [
        'When the service ended, the servers were shut down and the account and app data held on them was deleted. We keep no copy of this data.',
        'Data stored locally on your device is removed when you uninstall the app. Purchase records held by Google Play and Apple are governed by those companies’ own privacy policies.',
        'See the Aida account and data deletion page for how to request deletion.',
      ] },
      { h: 'Your rights', p: [
        'You have the right to access, rectify and erase your data, to object to its processing, and the other rights under the GDPR and KVKK Art. 11.',
        `Send requests to ${COMPANY.email} or to the postal address above; we reply within 30 days. You may also complain to your local supervisory authority in the EU or to the Turkish Personal Data Protection Authority.`,
      ] },
    ],
    back: 'Back to home',
  },
  deletion: {
    title: 'Aida account and data deletion · Puhu Software',
    description: 'Users of Aida: AI Calorie Counter, Diet can request deletion of their account and data here.',
    kicker: APP,
    h1: 'Aida account and data deletion',
    updated: 'Last updated: 4 December 2026',
    intro: `This page explains how users of ${APP} (Google Play package ${PKG}), developed by ${COMPANY.name}, can have their account and associated data deleted.`,
    sections: [
      { h: 'Status of the service', p: [
        'Aida has been unpublished and its servers have been shut down. All accounts and associated data held on the servers have been deleted. You do not need to do anything for your data to be deleted.',
      ] },
      { h: 'If you still want to request deletion', list: [
        `Send an email to ${COMPANY.email} with the subject “Aida account deletion”.`,
        'Include the email address you used for your Aida account.',
        'We reply within 30 days and confirm in writing that no data about you remains, or that we have deleted what remained.',
      ] },
      { h: 'Data that is deleted', list: [
        'Account data: email address and sign-in and verification details.',
        'Meal, calorie and goal records you entered, and content you sent for AI analysis.',
        'Records of your subscription status.',
      ] },
      { h: 'Data that is kept, and for how long', list: [
        'We keep no data from Aida accounts.',
        'The email you send us to request deletion is kept for up to 2 years after your request is closed, then deleted.',
        'Purchase records held by Google Play and Apple are governed by their own policies. If you still have an active subscription, cancel it in Google Play under Payments and subscriptions, or in the Subscriptions section of your Apple account.',
        'Data left on your device is removed when you uninstall the app.',
      ] },
    ],
    back: 'Back to home',
  },
};

export function getAida(lang: Lang, page: AidaPage): AidaDoc { return (lang === 'en' ? en : tr)[page]; }
