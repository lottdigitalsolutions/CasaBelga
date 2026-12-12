import dict from './dict.json';
import extra from './extra';

export type Lang = 'pt' | 'en' | 'es';

export const LANGS: Lang[] = ['pt', 'en', 'es'];

export const LOCALE_META: Record<Lang, { code: string; htmlLang: string; ogLocale: string; path: string; intl: string }> = {
  pt: { code: 'PT', htmlLang: 'pt-BR', ogLocale: 'pt_BR', path: '/', intl: 'pt-BR' },
  en: { code: 'EN', htmlLang: 'en', ogLocale: 'en_US', path: '/en/', intl: 'en-US' },
  es: { code: 'ES', htmlLang: 'es', ogLocale: 'es_ES', path: '/es/', intl: 'es-ES' },
};

const TABLE: Record<string, [string, string]> = { ...(dict as unknown as Record<string, [string, string]>), ...extra };
const IDX: Record<Lang, number> = { pt: -1, en: 0, es: 1 };
const warned = new Set<string>();

/**
 * Traduz um texto escrito em português (o texto original do protótipo é a chave).
 * Chaves que começam com "#" identificam pedaços de palavra (ex.: a letra onde o canário pousa).
 */
export function translate(lang: Lang, pt: string): string {
  const i = IDX[lang];
  if (i < 0) return pt.startsWith('#') ? '' : pt;
  if (!pt.trim()) return pt;
  const row = TABLE[pt] ?? TABLE[pt.trim()] ?? TABLE['@' + pt];
  if (!row && pt.includes(' · ')) return pt.split(' · ').map((part) => translate(lang, part)).join(' · ');
  if (!row) {
    if (!warned.has(pt)) {
      warned.add(pt);
      console.warn(`[i18n] sem tradução (${lang}): ${JSON.stringify(pt.slice(0, 80))}`);
    }
    return pt;
  }
  const v = row[i];
  return v.startsWith('|') ? v.slice(1) : v;
}

export const useT = (lang: Lang) => (pt: string) => translate(lang, pt);

/** Para textos com quebras de linha: usa a tradução do bloco inteiro ou, se não houver, linha a linha. */
export function translateBlock(lang: Lang, pt: string): string {
  if (lang === 'pt' || TABLE[pt] || !pt.includes('\n')) return translate(lang, pt);
  return pt.split('\n').map((line) => translate(lang, line)).join('\n');
}

/** Endereços de cada página em cada idioma. */
export const ROUTES = {
  choice: { pt: '/', en: '/en/', es: '/es/' },
  house: { pt: '/casabelga/', en: '/en/casabelga/', es: '/es/casabelga/' },
} as const satisfies Record<string, Record<Lang, string>>;
export type Page = keyof typeof ROUTES;
