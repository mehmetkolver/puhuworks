import { useRef, useState, type SubmitEvent } from 'react';

export interface ContactLabels {
  name: string; mail: string; type: string; msg: string; ph: string; send: string; privacy: string;
  sentH: string; sentP: string; again: string; sending: string; error: string;
}

/**
 * Seçeneklerin sunucudaki anahtarları; sıra i18n `f.types` ile aynı
 * (Mobil uygulama, Web, Yapay zeka, Tasarım, Henüz emin değilim).
 */
const TOPICS = ['mobile', 'web', 'ai', 'design', 'unsure'] as const;

/**
 * İletişim formu. Gönderim adresi .env içindeki PUBLIC_CONTACT_ENDPOINT:
 * Stocky API'sinin `POST /site-contact` ucu (2026-12-03; sözleşme
 * stocky-backend docs/site-contact-sozlesme.md). Gövde: name, email, topic,
 * message, lang + bot tuzağı (`website`, gizli) ve doldurma süresi (`elapsedMs`).
 * Adres yoksa teşekkür ekranı açılır ve konsola uyarı düşer: yayından önce bağlanmalı.
 */
export default function ContactForm({ labels: L, types, lang, fallbackEmail, privacyHref, privacyLink }: { labels: ContactLabels; types: readonly string[]; lang: string; fallbackEmail?: string; privacyHref?: string; privacyLink?: string }) {
  const [type, setType] = useState(0);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  // Formun ekrana geliş anı: sunucu 2,5 sn'den hızlı doldurulanı bot sayar.
  const acilis = useRef(Date.now());
  const endpoint = import.meta.env.PUBLIC_CONTACT_ENDPOINT as string | undefined;

  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get('name'),
      email: fd.get('email'),
      message: fd.get('message'),
      topic: TOPICS[type] ?? 'unsure',
      lang,
      website: fd.get('website') ?? '',
      elapsedMs: Date.now() - acilis.current,
    };
    if (!endpoint) {
      console.warn('[ContactForm] PUBLIC_CONTACT_ENDPOINT tanımlı değil; mesaj gönderilmedi.', data);
      setState('sent');
      return;
    }
    setState('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch {
      setState('error');
    }
  }

  function again() {
    acilis.current = Date.now();
    setState('idle');
  }

  if (state === 'sent') {
    return (
      <div role="status" className="pw-sent">
        <span className="pw-check" style={{ width: 64, height: 64 }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        <h3 className="pw-display" style={{ margin: 0, fontSize: 28 }}>{L.sentH}</h3>
        <p style={{ margin: 0, maxWidth: 360, color: 'var(--muted)', lineHeight: 1.6 }}>{L.sentP}</p>
        <button type="button" className="pw-btn pw-btn--ghost pw-btn--sm" onClick={again}>{L.again}</button>
      </div>
    );
  }

  return (
    <form className="pw-form" onSubmit={submit}>
      <div className="pw-form__row">
        <label className="pw-field">{L.name}<input className="pw-input" name="name" required maxLength={100} autoComplete="name" /></label>
        <label className="pw-field">{L.mail}<input className="pw-input" name="email" type="email" required maxLength={254} autoComplete="email" /></label>
      </div>
      {/* Bot tuzağı: insan görmez ve sekmeyle ulaşmaz; dolu gelirse sunucu sessizce yutar. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
      <fieldset>
        <legend className="pw-field">{L.type}</legend>
        <div className="pw-tags">
          {types.map((t, i) => (
            <button key={i} type="button" className="pw-chip" aria-pressed={type === i} onClick={() => setType(i)}>{t}</button>
          ))}
        </div>
      </fieldset>
      <label className="pw-field">{L.msg}<textarea className="pw-input" name="message" rows={4} maxLength={4000} placeholder={L.ph} /></label>
      {state === 'error' && (
        <p className="pw-field__error" role="alert">
          {L.error}{' '}
          {fallbackEmail ? <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a> : null}
        </p>
      )}
      <button type="submit" className="pw-btn pw-btn--inverse pw-btn--lg pw-btn--block" disabled={state === 'sending'}>
        {state === 'sending' ? L.sending : L.send} <span className="pw-arrow" aria-hidden="true">→</span>
      </button>
      <p className="pw-form__note">
        {L.privacy}
        {privacyHref && privacyLink ? <>{' '}<a href={privacyHref}>{privacyLink}</a></> : null}
      </p>
    </form>
  );
}
