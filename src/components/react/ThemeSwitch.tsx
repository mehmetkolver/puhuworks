import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';
declare global { interface Window { __pwSetTheme?: (t: Theme) => void } }

/** Tema düğmesi. Asıl işi Base.astro'daki __pwSetTheme yapar (kök + ters paneller + kayıt). */
export default function ThemeSwitch({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [theme, setTheme] = useState<Theme>('dark');
  useEffect(() => {
    const t = document.documentElement.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') setTheme(t);
  }, []);
  const dark = theme === 'dark';
  function toggle() {
    const next: Theme = dark ? 'light' : 'dark';
    window.__pwSetTheme?.(next);
    setTheme(next);
  }
  return (
    <button type="button" className="pw-iconbtn" aria-label={dark ? toLight : toDark} onClick={toggle}>
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
