/**
 * Puhuworks bileşenleri — tipler (belge niteliğinde). Çalışan kod: components/bundle.js (window.Puhuworks).
 * Hepsi bir `.pw-root` kabının içinde kullanılır; tema `data-theme="dark" | "light"` ile seçilir.
 */
import type { ReactNode, ChangeEvent } from 'react';

export type Theme = 'dark' | 'light';
export interface Screen { src: string; alt: string }
export interface LinkItem { label: string; href: string }

/** Logo C "Halka": iki göz halkası + gaga ve PUHU WORKS. `small`: 32 px altı için dolu sürüm. */
export interface LogoProps { href?: string; size?: 'md' | 'sm'; withText?: boolean; small?: boolean }

export interface HeaderProps {
  homeHref?: string;
  links?: LinkItem[];
  navLabel?: string;
  lang?: string;
  onLangChange?: (lang: string) => void;
  theme?: Theme;
  onThemeChange?: (theme: Theme) => void;
  /** Sağdaki birincil eylem; 640px altında gizlenir. */
  cta?: LinkItem;
}

export interface LangSwitchProps { value: string; options?: { value: string; label: string }[]; onChange?: (v: string) => void; label?: string }
export interface ThemeSwitchProps { theme: Theme; onChange?: (t: Theme) => void; toLightLabel?: string; toDarkLabel?: string }

export interface ButtonProps {
  /** primary: brand dolgu (sayfada tek). ghost: kenarlı ikincil. inverse: renkli bant üstünde. */
  variant?: 'primary' | 'ghost' | 'inverse';
  /** sm 44px · md 48px · lg 56px */
  size?: 'sm' | 'md' | 'lg';
  /** Verilirse <a>, yoksa <button>. */
  href?: string;
  /** Sonraki adıma götüren eylemde → oku (hover'da 4px kayar). */
  arrow?: boolean;
  block?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

export interface ChipProps { pressed?: boolean; onClick?: () => void; children: ReactNode }
export interface TagProps { children: ReactNode }
export interface BadgeProps { pulse?: boolean; children: ReactNode }
export interface OverlineProps { children: ReactNode }

export interface SectionHeaderProps {
  overline?: string;
  title: ReactNode;
  lead?: string;
  /** stack: alt alta (varsayılan) · split: başlık solda, giriş sağda · center */
  layout?: 'stack' | 'split' | 'center';
  level?: 2 | 3;
  id?: string;
}

export type IconName = 'check' | 'arrow' | 'phone' | 'web' | 'spark' | 'pen' | 'sun' | 'moon' | 'mail' | 'plus';
export interface IconProps { name: IconName; size?: 16 | 18 | 20 | 24 | number; strokeWidth?: number; /** Verilirse ikon anlamlı sayılır (role="img"). */ label?: string }
export interface IconBoxProps { icon: IconName | ReactNode; tone?: 'soft' | 'brand' }

export interface ServiceCardProps { icon: IconName | ReactNode; title: string; description: string; tags?: string[]; /** İlk kart: dolu ikon kutusu. */ featured?: boolean }
export interface StepCardProps { number: string; title: string; description: string; output?: string }

export interface StatProps { value: string; suffix?: string; label: string }
/** Yalnız doğrulanabilir rakamlar (koddan, mağazadan). */
export interface ProofStripProps { items: StatProps[]; label?: string }

export interface PhoneProps { src: string; alt: string; width?: number | string; eager?: boolean }
export interface BrowserProps { src: string; alt: string }
/** Açılışta 3 telefon; süs olduğu için ekran okuyucudan gizlidir. */
export interface PhoneFanProps { screens: [Screen, Screen, Screen] | Screen[]; float?: boolean }

export interface TabItem { label: string; content: ReactNode }
export interface TabsProps { tabs: TabItem[]; label: string; value?: number; defaultValue?: number; onChange?: (index: number) => void; panelClassName?: string }

export interface ProductTab {
  label: string;
  title: string;
  text: string;
  bullets?: string[];
  /** 2–3 telefon ekranı … */
  screens?: Screen[];
  /** … ya da tek bir web paneli ekranı. */
  browser?: Screen;
}
export interface ProductPanelProps {
  id?: string;
  logos: string[];
  name: string;
  tagline?: string;
  lead?: string;
  stack?: string[];
  points: { title: string; text: string }[];
  tabs?: ProductTab[];
  stats?: StatProps[];
  /** Karşı temada çizilir (sayfa koyuysa panel açık). */
  inverse?: boolean;
  /** inverse için sayfanın teması. */
  pageTheme?: Theme;
}

export interface QualityGridProps { items: { number?: string; title: string; text: string; proof?: string }[] }

export interface FieldProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'tel';
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  /** Ne olduğunu ve ne yapılacağını söyleyen tek cümle. */
  error?: string;
}

export interface ContactData { name: string; email: string; message: string; type?: string }
export interface ContactBandProps {
  id?: string;
  title: string;
  lead?: string;
  steps?: string[];
  /** Verilmezse doğrudan iletişim satırı gösterilmez. */
  email?: string;
  /** Proje türü seçenekleri (tek seçim). */
  types?: string[];
  /** Gönderimi yapan işlev; Promise dönerse beklenir, reddedilirse hata satırı çıkar. Verilmezse yalnız teşekkür ekranı açılır. */
  onSubmit?: (data: ContactData) => Promise<unknown> | void;
  labels?: Partial<Record<'name' | 'email' | 'type' | 'message' | 'placeholder' | 'send' | 'sending' | 'privacy' | 'sentTitle' | 'sentText' | 'again' | 'direct' | 'error', string>>;
}

export interface FaqProps { items: { q: string; a: string }[]; /** -1: hepsi kapalı */ defaultOpen?: number }
export interface MarqueeProps { items: string[]; label?: string }
export interface FooterProps { links?: LinkItem[]; navLabel?: string; copyright?: string }
