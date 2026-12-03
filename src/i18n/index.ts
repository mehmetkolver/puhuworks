import { tr, type Dict } from './tr';
import { en } from './en';

export type Lang = 'tr' | 'en';
export const LANGS: Lang[] = ['tr', 'en'];
export function getDict(lang: Lang): Dict { return lang === 'en' ? en : tr; }
export function pathFor(lang: Lang): string { return lang === 'en' ? '/en/' : '/'; }
