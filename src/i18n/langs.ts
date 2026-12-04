import { en } from './en';
import { fa } from './fa';

/** Every UI (system) language. Adding one = a dictionary file shaped like `en.ts` + one line here. */
export const UI_LANGS = {
  en: { label: 'English', dir: 'ltr', locale: 'en-US', dict: en },
  fa: { label: 'فارسی', dir: 'rtl', locale: 'fa-IR-u-ca-gregory-nu-latn', dict: fa },
} as const;

export type UiLang = keyof typeof UI_LANGS;
export const UI_LANG_IDS = Object.keys(UI_LANGS) as UiLang[];
export const DEFAULT_UI_LANG: UiLang = 'en';

/** First visit: follow the browser's language when we have it, else English. */
export function detectUiLang(browserLang: string | undefined): UiLang {
  const base = browserLang?.toLowerCase().split('-')[0];
  return UI_LANG_IDS.find((id) => id === base) ?? DEFAULT_UI_LANG;
}
