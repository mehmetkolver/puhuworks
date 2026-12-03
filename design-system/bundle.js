/* @ds-bundle: {"format":4,"namespace":"Puhuworks","components":[{"name":"Logo"},{"name":"Header"},{"name":"LangSwitch"},{"name":"ThemeSwitch"},{"name":"Button"},{"name":"Chip"},{"name":"Tag"},{"name":"Badge"},{"name":"Overline"},{"name":"SectionHeader"},{"name":"IconBox"},{"name":"ServiceCard"},{"name":"StepCard"},{"name":"Stat"},{"name":"ProofStrip"},{"name":"Phone"},{"name":"Browser"},{"name":"PhoneFan"},{"name":"Tabs"},{"name":"ProductPanel"},{"name":"QualityGrid"},{"name":"Field"},{"name":"ContactBand"},{"name":"Faq"},{"name":"Marquee"},{"name":"Footer"},{"name":"Icon"}]} */
/* Puhuworks bileşenleri. Bağımlılık: window.React ve window.ReactDOM (18+). Stiller: tokens.css + components/bundle.css.
   Derleme gerektirmez; React projesinde aynı API ile TypeScript'e taşınabilir (tipler: components/index.d.ts). */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState, useId = React.useId || function () { var r = React.useRef('pw-' + Math.random().toString(36).slice(2, 8)); return r.current; };
  function cx() { var o = []; for (var i = 0; i < arguments.length; i++) { if (arguments[i]) o.push(arguments[i]); } return o.join(' '); }
  function rest(props, omit) { var o = {}; for (var k in props) { if (omit.indexOf(k) < 0 && k !== 'children') o[k] = props[k]; } return o; }

  /* ---------- Icon: 24px çizgi, Feather/Lucide çizgisi ---------- */
  var PATHS = {
    check: ['M20 6 9 17l-5-5'],
    arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
    phone: ['M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M11 18h2'],
    web: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M2 9h20', 'M8 14l-2 2 2 2', 'M16 14l2 2-2 2'],
    spark: ['M12 3l1.9 4.6 4.6 1.9-4.6 1.9L12 16l-1.9-4.6-4.6-1.9 4.6-1.9z', 'M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z'],
    pen: ['M12 19l7-7 3 3-7 7-3-3z', 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z', 'M2 2l7.6 7.6'],
    sun: ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'],
    moon: ['M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'],
    mail: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'm22 6-10 7L2 6'],
    plus: ['M12 5v14', 'M5 12h14']
  };
  function Icon(p) {
    var size = p.size || 24;
    var paths = PATHS[p.name] || [];
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: p.strokeWidth || 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': p.label ? undefined : 'true', role: p.label ? 'img' : undefined, 'aria-label': p.label },
      paths.map(function (d, i) { return h('path', { key: i, d: d }); }));
  }

  /* ---------- Logo: C "Halka" — iki göz halkası, göz bebekleri, gaga + PUHU WORKS ---------- */
  function LogoMark(p) {
    var c = 'var(--brand)';
    if (p.small) {
      return h('svg', { className: 'pw-logo__svg', viewBox: '0 0 64 64', 'aria-hidden': 'true' },
        h('circle', { cx: 20, cy: 30, r: 15, fill: c }), h('circle', { cx: 44, cy: 30, r: 15, fill: c }),
        h('circle', { cx: 22, cy: 28, r: 6, fill: '#FFFFFF' }), h('circle', { cx: 46, cy: 28, r: 6, fill: '#FFFFFF' }),
        h('path', { d: 'M27 48L32 57L37 48Z', fill: c }));
    }
    return h('svg', { className: 'pw-logo__svg', viewBox: '0 0 64 64', 'aria-hidden': 'true' },
      h('circle', { cx: 20, cy: 28, r: 13, fill: 'none', stroke: c, strokeWidth: 6 }),
      h('circle', { cx: 44, cy: 28, r: 13, fill: 'none', stroke: c, strokeWidth: 6 }),
      h('circle', { cx: 22.5, cy: 26, r: 4, fill: c }), h('circle', { cx: 46.5, cy: 26, r: 4, fill: c }),
      h('path', { d: 'M27.5 47L32 55L36.5 47Z', fill: c, stroke: c, strokeWidth: 2, strokeLinejoin: 'round' }));
  }
  function Logo(p) {
    var text = p.withText === false ? null : h('span', { className: 'pw-logo__word', 'aria-hidden': 'true' }, 'PUHU WORKS');
    return h(p.href ? 'a' : 'span', { className: cx('pw-logo', p.size === 'sm' && 'pw-logo--sm'), href: p.href, 'aria-label': 'Puhuworks' }, h(LogoMark, { small: p.small }), text);
  }

  /* ---------- Button ---------- */
  function Button(p) {
    var cls = cx('pw-btn', 'pw-btn--' + (p.variant || 'primary'), p.size && p.size !== 'md' && 'pw-btn--' + p.size, p.block && 'pw-btn--block', p.className);
    var kids = [p.children, p.arrow ? h('span', { key: 'a', className: 'pw-arrow', 'aria-hidden': 'true' }, '→') : null];
    var r = rest(p, ['variant', 'size', 'block', 'arrow', 'className']);
    r.className = cls;
    if (p.href) return h('a', r, kids);
    if (!r.type) r.type = 'button';
    return h('button', r, kids);
  }

  function Chip(p) { return h('button', { type: 'button', className: 'pw-chip', 'aria-pressed': p.pressed ? 'true' : 'false', onClick: p.onClick }, p.children); }
  function Tag(p) { return h('span', { className: 'pw-tag' }, p.children); }
  function Tags(list) { return h('div', { className: 'pw-tags' }, (list || []).map(function (t, i) { return h(Tag, { key: i }, t); })); }
  function Badge(p) { return h('span', { className: cx('pw-badge', p.className) }, p.pulse === false ? null : h('span', { className: 'pw-badge__dot', 'aria-hidden': 'true' }), p.children); }
  function Overline(p) { return h('p', { className: 'pw-overline' }, p.children); }

  function SectionHeader(p) {
    var Tag_ = 'h' + (p.level || 2);
    var titleBlock = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 680 } },
      p.overline ? h(Overline, null, p.overline) : null,
      h(Tag_, { className: 'pw-h2', id: p.id }, p.title));
    if (p.layout === 'split') return h('div', { className: 'pw-sechead pw-sechead--split' }, titleBlock, p.lead ? h('p', { className: 'pw-lead', style: { maxWidth: 440 } }, p.lead) : null);
    return h('div', { className: cx('pw-sechead', p.layout === 'center' && 'pw-sechead--center') },
      p.overline ? h(Overline, null, p.overline) : null,
      h(Tag_, { className: 'pw-h2', id: p.id }, p.title),
      p.lead ? h('p', { className: 'pw-lead' }, p.lead) : null);
  }

  function IconBox(p) { return h('span', { className: cx('pw-iconbox', p.tone === 'brand' && 'pw-iconbox--brand') }, typeof p.icon === 'string' ? h(Icon, { name: p.icon }) : p.icon); }

  function ServiceCard(p) {
    return h('article', { className: 'pw-card' },
      h(IconBox, { icon: p.icon, tone: p.featured ? 'brand' : 'soft' }),
      h('h3', null, p.title), h('p', null, p.description),
      p.tags && p.tags.length ? h('div', { className: 'pw-card__foot' }, Tags(p.tags)) : null);
  }

  function StepCard(p) {
    return h('li', { className: 'pw-card', style: { gap: 14 } },
      h('span', { className: 'pw-card__num' }, p.number), h('h3', null, p.title), h('p', null, p.description),
      p.output ? h('span', { className: 'pw-card__out' }, p.output) : null);
  }

  function Stat(p) {
    return h('div', { className: 'pw-stat' },
      h('span', { className: 'pw-stat__num' }, p.value, p.suffix ? h('em', null, p.suffix) : null),
      h('span', { className: 'pw-stat__label' }, p.label));
  }
  function ProofStrip(p) { return h('div', { className: 'pw-proof', 'aria-label': p.label }, (p.items || []).map(function (s, i) { return h(Stat, { key: i, value: s.value, suffix: s.suffix, label: s.label }); })); }

  /* ---------- Cihaz çerçeveleri ---------- */
  function Phone(p) { return h('div', { className: 'pw-phone', style: p.width ? { width: p.width } : undefined }, h('img', { src: p.src, alt: p.alt || '', loading: p.eager ? undefined : 'lazy' })); }
  function Browser(p) { return h('figure', { className: 'pw-browser' }, h('div', { className: 'pw-browser__bar', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')), h('img', { src: p.src, alt: p.alt || '' })); }
  function PhoneFan(p) {
    var s = p.screens || [];
    return h('div', { className: 'pw-fan', 'aria-hidden': 'true' }, s.slice(0, 3).map(function (sc, i) {
      return h('div', { key: i, className: 'pw-fan__item' }, h('div', { className: p.float === false ? undefined : 'pw-float' }, h(Phone, { src: sc.src, alt: '', eager: true })));
    }));
  }

  /* ---------- Tabs (WAI-ARIA tabs, ok tuşlarıyla) ---------- */
  function Tabs(p) {
    var base = useId();
    var st = useState(p.defaultValue || 0);
    var active = p.value != null ? p.value : st[0];
    function pick(i) { if (p.value == null) st[1](i); if (p.onChange) p.onChange(i); }
    function onKey(e) {
      var n = p.tabs.length, i = active;
      if (e.key === 'ArrowRight') i = (active + 1) % n; else if (e.key === 'ArrowLeft') i = (active - 1 + n) % n; else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = n - 1; else return;
      e.preventDefault(); pick(i);
      var el = document.getElementById(base + '-t' + i); if (el) el.focus();
    }
    var cur = p.tabs[active] || p.tabs[0];
    return h(React.Fragment, null,
      h('div', { className: 'pw-tabs', role: 'tablist', 'aria-label': p.label, onKeyDown: onKey },
        p.tabs.map(function (t, i) {
          return h('button', { key: i, type: 'button', className: 'pw-tab', role: 'tab', id: base + '-t' + i, 'aria-controls': base + '-p' + i, 'aria-selected': i === active ? 'true' : 'false', tabIndex: i === active ? 0 : -1, onClick: function () { pick(i); } }, t.label);
        })),
      h('div', { key: active, role: 'tabpanel', id: base + '-p' + active, 'aria-labelledby': base + '-t' + active, className: cx('pw-tabpanel', p.panelClassName) }, cur.content));
  }

  /* ---------- Ürün paneli ---------- */
  function StageContent(tab) {
    var wide = !!tab.browser;
    return h('div', { className: cx('pw-stage', wide && 'pw-stage--wide') },
      h('div', { className: 'pw-stage__copy' },
        h('h4', null, tab.title), h('p', null, tab.text),
        tab.bullets && tab.bullets.length ? h('ul', null, tab.bullets.map(function (b, i) { return h('li', { key: i }, b); })) : null),
      wide ? h(Browser, tab.browser) : h('div', { className: 'pw-phones' }, (tab.screens || []).map(function (s, i) { return h(Phone, { key: i, src: s.src, alt: s.alt }); })));
  }
  function ProductPanel(p) {
    var hid = useId();
    var theme = p.inverse ? (p.pageTheme === 'light' ? 'dark' : 'light') : undefined;
    return h('article', { className: 'pw-product', id: p.id, 'data-theme': theme, 'aria-labelledby': hid },
      h('div', { className: 'pw-product__head' },
        h('div', { className: 'pw-product__intro' },
          h('div', { className: 'pw-product__id' },
            h('div', { className: 'pw-product__logos' }, (p.logos || []).map(function (src, i) { return h('img', { key: i, className: 'pw-product__logo', src: src, alt: '', width: 56, height: 56 }); })),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } },
              h('h3', { className: 'pw-h3', id: hid }, p.name),
              p.tagline ? h('span', { className: 'pw-product__tagline' }, p.tagline) : null)),
          p.lead ? h('p', { className: 'pw-lead' }, p.lead) : null,
          p.stack && p.stack.length ? Tags(p.stack) : null),
        h('ul', { className: 'pw-points' }, (p.points || []).map(function (pt, i) {
          return h('li', { key: i }, h('span', { className: 'pw-check' }, h(Icon, { name: 'check', size: 14, strokeWidth: 3 })),
            h('div', { style: { minWidth: 0 } }, h('strong', null, pt.title), h('span', { className: 'pw-points__text' }, pt.text)));
        }))),
      p.tabs && p.tabs.length ? h(Tabs, { label: p.name, tabs: p.tabs.map(function (t) { return { label: t.label, content: StageContent(t) }; }) }) : null,
      p.stats && p.stats.length ? h('div', { className: 'pw-statrow' }, p.stats.map(function (s, i) { return h(Stat, { key: i, value: s.value, suffix: s.suffix, label: s.label }); })) : null);
  }

  function QualityGrid(p) {
    return h('div', { className: 'pw-qgrid' }, (p.items || []).map(function (q, i) {
      return h('div', { key: i, className: 'pw-qitem' }, h('span', { className: 'pw-qitem__n' }, q.number || String(i + 1).padStart(2, '0')), h('h3', null, q.title), h('p', null, q.text), q.proof ? h('p', { className: 'pw-qitem__proof' }, q.proof) : null);
    }));
  }

  /* ---------- Form ---------- */
  function Field(p) {
    var id = useId();
    var errId = id + '-err';
    var control = h(p.multiline ? 'textarea' : 'input', {
      id: id, className: 'pw-input', name: p.name, type: p.multiline ? undefined : (p.type || 'text'), rows: p.multiline ? (p.rows || 4) : undefined,
      required: p.required, placeholder: p.placeholder, autoComplete: p.autoComplete, value: p.value, defaultValue: p.defaultValue, onChange: p.onChange,
      'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': p.error ? errId : undefined });
    return h('label', { className: 'pw-field', htmlFor: id }, p.label, control, p.error ? h('span', { id: errId, className: 'pw-field__error' }, p.error) : null);
  }

  function ContactBand(p) {
    var L = p.labels || {};
    var types = p.types || [];
    var typeSt = useState(0), sentSt = useState(false), busySt = useState(false), errSt = useState('');
    function submit(e) {
      e.preventDefault();
      var fd = new FormData(e.currentTarget);
      var data = { name: fd.get('name'), email: fd.get('email'), message: fd.get('message'), type: types[typeSt[0]] };
      if (!p.onSubmit) { sentSt[1](true); return; }
      busySt[1](true); errSt[1]('');
      Promise.resolve(p.onSubmit(data)).then(function () { sentSt[1](true); }, function () { errSt[1](L.error || 'Mesaj gönderilemedi. Lütfen tekrar deneyin ya da e-postayla yazın.'); }).then(function () { busySt[1](false); });
    }
    var form = sentSt[0]
      ? h('div', { role: 'status', className: 'pw-sent' },
          h('span', { className: 'pw-check', style: { width: 64, height: 64 } }, h(Icon, { name: 'check', size: 30, strokeWidth: 2.5 })),
          h('h3', { className: 'pw-display', style: { margin: 0, fontSize: 28 } }, L.sentTitle || 'Teşekkürler!'),
          h('p', { style: { margin: 0, maxWidth: 360, color: 'var(--muted)', lineHeight: 1.6 } }, L.sentText || 'Mesajınız bize ulaştı.'),
          h(Button, { variant: 'ghost', size: 'sm', onClick: function () { sentSt[1](false); } }, L.again || 'Yeni mesaj yaz'))
      : h('form', { className: 'pw-form', onSubmit: submit, noValidate: false },
          h('div', { className: 'pw-form__row' },
            h(Field, { label: L.name || 'Adınız', name: 'name', required: true, autoComplete: 'name' }),
            h(Field, { label: L.email || 'E-posta', name: 'email', type: 'email', required: true, autoComplete: 'email' })),
          types.length ? h('fieldset', null, h('legend', { className: 'pw-field' }, L.type || 'Ne yapmak istiyorsunuz?'),
            h('div', { className: 'pw-tags' }, types.map(function (t, i) { return h(Chip, { key: i, pressed: typeSt[0] === i, onClick: function () { typeSt[1](i); } }, t); }))) : null,
          h(Field, { label: L.message || 'Projenizi birkaç cümleyle anlatın', name: 'message', multiline: true, placeholder: L.placeholder }),
          errSt[0] ? h('p', { className: 'pw-field__error', role: 'alert' }, errSt[0]) : null,
          h(Button, { type: 'submit', variant: 'inverse', size: 'lg', block: true, arrow: true, disabled: busySt[0] }, busySt[0] ? (L.sending || 'Gönderiliyor…') : (L.send || 'Mesajı gönder')),
          L.privacy ? h('p', { className: 'pw-form__note' }, L.privacy) : null);
    return h('div', { className: 'pw-contact', id: p.id },
      h('div', { className: 'pw-contact__copy' },
        h('h2', { className: 'pw-h-contact' }, p.title),
        p.lead ? h('p', null, p.lead) : null,
        p.steps && p.steps.length ? h('ol', { className: 'pw-contact__steps' }, p.steps.map(function (s, i) { return h('li', { key: i }, h('b', null, i + 1), s); })) : null,
        p.email ? h('div', { className: 'pw-contact__direct' }, L.direct || 'Doğrudan yazmak isterseniz',
          h('a', { href: 'mailto:' + p.email }, h(Icon, { name: 'mail', size: 20 }), p.email)) : null),
      h('div', { className: 'pw-contact__form' }, form));
  }

  /* ---------- FAQ ---------- */
  function Faq(p) {
    var st = useState(p.defaultOpen == null ? 0 : p.defaultOpen);
    var base = useId();
    return h('div', { className: 'pw-faqlist' }, (p.items || []).map(function (it, i) {
      var open = st[0] === i;
      return h('div', { key: i, className: 'pw-faq', 'data-open': open ? 'true' : 'false' },
        h('button', { type: 'button', className: 'pw-faq__q', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': base + '-a' + i, onClick: function () { st[1](open ? -1 : i); } },
          it.q, h('span', { className: 'pw-faq__icon', 'aria-hidden': 'true' }, h(Icon, { name: 'plus', size: 16 }))),
        open ? h('p', { className: 'pw-faq__a', id: base + '-a' + i }, it.a) : null);
    }));
  }

  function Marquee(p) {
    var items = (p.items || []).concat(p.items || []);
    return h('div', { className: 'pw-marquee', role: 'region', 'aria-label': p.label },
      h('div', { className: 'pw-marquee__track' }, items.map(function (x, i) { return h('span', { key: i, className: 'pw-tag', 'aria-hidden': i >= (p.items || []).length ? 'true' : undefined }, x); })));
  }

  /* ---------- Dil ve tema ---------- */
  function LangSwitch(p) {
    var opts = p.options || [{ value: 'tr', label: 'TR' }, { value: 'en', label: 'EN' }];
    return h('div', { className: 'pw-seg', role: 'group', 'aria-label': p.label || 'Dil / Language' },
      opts.map(function (o) { return h('button', { key: o.value, type: 'button', 'aria-pressed': p.value === o.value ? 'true' : 'false', onClick: function () { p.onChange && p.onChange(o.value); } }, o.label); }));
  }
  function ThemeSwitch(p) {
    var dark = p.theme !== 'light';
    var label = dark ? (p.toLightLabel || 'Açık temaya geç') : (p.toDarkLabel || 'Koyu temaya geç');
    return h('button', { type: 'button', className: 'pw-iconbtn', 'aria-label': label, onClick: function () { p.onChange && p.onChange(dark ? 'light' : 'dark'); } }, h(Icon, { name: dark ? 'sun' : 'moon', size: 18 }));
  }

  /* ---------- Header / Footer ---------- */
  function Header(p) {
    return h('header', { className: 'pw-wrap pw-header' },
      h(Logo, { href: p.homeHref || '#top' }),
      p.links && p.links.length ? h('nav', { className: 'pw-header__nav', 'aria-label': p.navLabel || 'Ana menü' }, p.links.map(function (l, i) { return h('a', { key: i, href: l.href, className: 'pw-navlink' }, l.label); })) : null,
      h('div', { className: 'pw-header__actions' },
        p.lang ? h(LangSwitch, { value: p.lang, onChange: p.onLangChange }) : null,
        p.theme ? h(ThemeSwitch, { theme: p.theme, onChange: p.onThemeChange }) : null,
        p.cta ? h(Button, { href: p.cta.href, size: 'sm', className: 'pw-header__cta' }, p.cta.label) : null));
  }
  function Footer(p) {
    return h('footer', { className: 'pw-footer' }, h('div', { className: 'pw-wrap pw-footer__in' },
      h(Logo, { size: 'sm' }),
      p.links && p.links.length ? h('nav', { 'aria-label': p.navLabel || 'Alt menü' }, p.links.map(function (l, i) { return h('a', { key: i, href: l.href, className: 'pw-navlink' }, l.label); })) : null,
      p.copyright ? h('span', null, p.copyright) : null));
  }

  window.Puhuworks = {
    Logo: Logo, Header: Header, LangSwitch: LangSwitch, ThemeSwitch: ThemeSwitch, Button: Button, Chip: Chip, Tag: Tag, Badge: Badge, Overline: Overline,
    SectionHeader: SectionHeader, IconBox: IconBox, ServiceCard: ServiceCard, StepCard: StepCard, Stat: Stat, ProofStrip: ProofStrip,
    Phone: Phone, Browser: Browser, PhoneFan: PhoneFan, Tabs: Tabs, ProductPanel: ProductPanel, QualityGrid: QualityGrid, Field: Field,
    ContactBand: ContactBand, Faq: Faq, Marquee: Marquee, Footer: Footer, Icon: Icon
  };
})();
