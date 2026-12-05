import { useSettingsStore } from '@/store/settingsStore';
import { en } from './en';
import { UI_LANGS, type UiLang } from './langs';

export { UI_LANGS, UI_LANG_IDS, detectUiLang, type UiLang } from './langs';

type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];

export type StringKey = Leaves<typeof en>;

const find = (dict: unknown, key: string): unknown =>
  key.split('.').reduce<unknown>((acc, part) => (acc as Record<string, unknown>)?.[part], dict);

export const currentUiLang = (): UiLang => useSettingsStore.getState().uiLang;

/** Look up a UI string by dotted path in the current UI language (then English) and fill `{placeholders}`. */
export function t(key: StringKey, vars?: Record<string, string | number>): string {
  const value = find(UI_LANGS[currentUiLang()].dict, key) ?? find(en, key);
  let out = typeof value === 'string' ? value : key;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
  return out;
}

/** Locale tag for number/date formatting in the current UI language (Latin digits, Gregorian dates). */
export const uiLocale = (): string => UI_LANGS[currentUiLang()].locale;
