import { COMPANY, LANGUAGES } from '../content';
import type { Lang } from '../content';
import { MODULES } from './modules';
import { PAGE_TEXTS } from './pages';

const TEXTS = { ...MODULES, ...PAGE_TEXTS };

/** Names that stay the same in every language. */
const SAME = new Set(['MedQLab', 'MedQLink', 'MedQBlood', 'MedQAps', 'WhatsApp', 'Email', 'medqlab.id']);

/**
 * Translates the texts of the inner pages, looked up by their English text.
 * A text without a translation stops the build, so no page can go live half translated.
 * {whatsapp} and {email} are filled in for every text; other {names} come from `values`.
 */
export const pageText =
  (lang: Lang) =>
  (en: string, values: Record<string, string> = {}): string => {
    let text = en;
    if (lang !== 'en' && !SAME.has(en)) {
      const found = TEXTS[en];
      if (!found) throw new Error(`No ${lang} translation for "${en}" in src/site/pageText`);
      text = found[{ id: 0, vi: 1, zh: 2 }[lang]];
    }
    const all: Record<string, string> = { whatsapp: COMPANY.whatsappDisplay, email: COMPANY.email, ...values };
    return text.replace(/\{(\w+)\}/g, (match, key) => all[key] ?? match);
  };

/** Punctuation between joined sentences. Chinese uses its own marks and no spaces. */
export const joiner = (lang: Lang) => {
  const zh = lang === 'zh';
  return {
    sentences: (...parts: string[]) => parts.join(zh ? '' : ' '),
    list: (parts: string[]) => parts.join(zh ? '、' : ', ') + (zh ? '。' : '.'),
    pair: (name: string, text: string) => name + (zh ? '：' : ': ') + text,
    stop: zh ? '。' : '.',
  };
};

/** One copy of a page per language: English has no prefix, the others start with /id, /vi or /zh. */
export const languagePaths = () =>
  LANGUAGES.map(({ code }) => ({ params: { lang: code === 'en' ? undefined : code }, props: { lang: code } }));
