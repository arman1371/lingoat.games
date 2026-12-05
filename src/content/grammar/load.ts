import { currentUiLang } from '@/i18n';
import { createGrammar } from './index';

/**
 * The lessons are a separate chunk: the unit page, the lesson page and the wrong-answer hint load
 * them on demand instead of shipping every explanation with the first paint.
 */
export type GrammarModule = typeof import('./index');

const pending = new Map<string, Promise<GrammarModule>>();

/** The lessons in the app language: Persian users get the Persian overlay (see src/content/fa). */
export function loadGrammar(): Promise<GrammarModule> {
  const lang = currentUiLang();
  let p = pending.get(lang);
  if (!p) {
    p = lang === 'fa' ? loadPersian() : import('./index');
    pending.set(lang, p);
  }
  return p;
}

async function loadPersian(): Promise<GrammarModule> {
  const [base, fa] = await Promise.all([import('./index'), import('@/content/fa')]);
  const dict = await fa.loadPersianGrammar();
  return {
    ...base,
    ...createGrammar(
      fa.translateDeep(base.GRAMMAR_TOPICS, dict, fa.hashText),
      fa.translateDeep(base.UNIT_TOPICS, dict, fa.hashText),
    ),
  };
}
