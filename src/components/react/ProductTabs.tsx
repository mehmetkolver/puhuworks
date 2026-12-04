import { useId, useRef, useState, type KeyboardEvent } from 'react';

export interface Screen { src: string; alt: string }
export interface ProductTab {
  label: string;
  title: string;
  text: string;
  bullets: readonly string[];
  phones?: Screen[];
  browser?: Screen;
}

/** Ürün panelinin sekmeleri (WAI-ARIA tabs). ← → Home End ile gezilir; panel her değişimde solarak gelir. */
export default function ProductTabs({ label, tabs }: { label: string; tabs: ProductTab[] }) {
  const base = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKey(e: KeyboardEvent) {
    const n = tabs.length;
    let i = active;
    if (e.key === 'ArrowRight') i = (active + 1) % n;
    else if (e.key === 'ArrowLeft') i = (active - 1 + n) % n;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = n - 1;
    else return;
    e.preventDefault();
    setActive(i);
    refs.current[i]?.focus();
  }
  const tab = tabs[active]!;
  const wide = Boolean(tab.browser);
  return (
    <>
      <div className="pw-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button key={i} ref={(el) => { refs.current[i] = el; }} type="button" className="pw-tab" role="tab"
            id={`${base}-t${i}`} aria-controls={`${base}-p${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}>{t.label}</button>
        ))}
      </div>
      <div key={active} role="tabpanel" id={`${base}-p${active}`} aria-labelledby={`${base}-t${active}`}
        className={`pw-tabpanel pw-stage${wide ? ' pw-stage--wide' : ''}`}>
        <div className="pw-stage__copy">
          <h4>{tab.title}</h4>
          <p>{tab.text}</p>
          <ul>{tab.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
        </div>
        {tab.browser ? (
          <figure className="pw-browser">
            <div className="pw-browser__bar" aria-hidden="true"><span /><span /><span /></div>
            <img src={tab.browser.src} alt={tab.browser.alt} width={1800} height={1097} loading="lazy" />
          </figure>
        ) : (
          <div className="pw-phones">
            {(tab.phones ?? []).map((s, i) => (
              <div className="pw-phone" key={s.src}><img src={s.src} alt={s.alt} width={600} height={1304} loading={i === 0 ? 'eager' : 'lazy'} /></div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
