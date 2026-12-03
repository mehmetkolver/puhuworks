import { useId, useState } from 'react';

/** Akordeon SSS; aynı anda bir soru açık. */
export default function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div className="pw-faqlist">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="pw-faq" data-open={isOpen ? 'true' : 'false'}>
            <button type="button" className="pw-faq__q" aria-expanded={isOpen} aria-controls={`${base}-a${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
              {it.q}
              <span className="pw-faq__icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </span>
            </button>
            <div id={`${base}-a${i}`} hidden={!isOpen}>{isOpen && <p className="pw-faq__a">{it.a}</p>}</div>
          </div>
        );
      })}
    </div>
  );
}
