// design-system/tokens.json → src/styles/tokens.css
// Tasarım sisteminden yeni tokens.json indirildiğinde: npm run tokens
import { readFileSync, writeFileSync } from 'node:fs';

const T = JSON.parse(readFileSync(new URL('../design-system/tokens.json', import.meta.url), 'utf8'));
const themes = T.color.themes.map((t) => t.id);
const first = themes[0];
const val = (v, theme) => {
  const raw = typeof v === 'string' ? v : (v[theme] ?? v[first]);
  return raw.startsWith('{') ? `var(--${raw.slice(1, -1)})` : raw;
};
const themed = (theme) => [...T.color.tokens, ...(T.shadow?.tokens ?? [])].map((t) => `  --${t.name}: ${val(t.value, theme)};`).join('\n');
const flat = ['spacing', 'radius', 'duration', 'easing', 'breakpoint']
  .flatMap((f) => (T[f]?.tokens ?? []).map((t) => `  --${t.name}: ${t.value};`));
const fonts = Object.entries(T.type.families).map(([k, v]) => `  --font-${k}: ${v};`);

const out = [
  `/* Puhu Software tasarım sistemi: design-system/tokens.json'dan üretildi (npm run tokens). Elle düzenlemeyin. */`,
  `:root, [data-theme="${first}"] {\n${themed(first)}\n}`,
  ...themes.slice(1).map((th) => `[data-theme="${th}"] {\n${themed(th)}\n}`),
  `:root {\n${[...flat, ...fonts].join('\n')}\n}`,
  '',
].join('\n\n');
writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), out);
console.log('tokens.css yazıldı:', T.color.tokens.length, 'renk,', flat.length, 'ölçü');
