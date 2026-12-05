import { useSettingsStore, DEFAULT_SETTINGS } from '@/store/settingsStore';
import { en } from './en';
import { fa } from './fa';
import { detectUiLang, t, uiLocale, UI_LANGS } from './index';

const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();
const leaves = (o: object, p = ''): [string, string][] =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === 'string'
      ? [[`${p}${k}`, v] as [string, string]]
      : leaves(v as object, `${p}${k}.`),
  );

describe('t', () => {
  afterEach(() => useSettingsStore.setState({ ...DEFAULT_SETTINGS, uiLang: 'en' }));

  it('looks up nested keys and fills placeholders', () => {
    useSettingsStore.setState({ uiLang: 'en' });
    expect(t('nav.home')).toBe('Learn');
    expect(t('home.streak', { n: 3 })).toBe('3-day streak');
  });
  it('falls back to the key', () => {
    expect(t('nope.missing' as never)).toBe('nope.missing');
  });
  it('follows the UI language', () => {
    useSettingsStore.setState({ uiLang: 'fa' });
    expect(t('nav.home')).toBe(fa.nav.home);
    expect(t('home.streak', { n: 3 })).toContain('3');
    expect(uiLocale()).toBe(UI_LANGS.fa.locale);
  });
  it('falls back to English for a string a language lacks', () => {
    useSettingsStore.setState({ uiLang: 'fa' });
    const nav = fa.nav as Record<string, string>;
    const saved = nav.home;
    delete nav.home;
    try {
      expect(t('nav.home')).toBe(en.nav.home);
    } finally {
      nav.home = saved!;
    }
  });
});

describe('detectUiLang', () => {
  it('maps browser languages onto the supported ones', () => {
    expect(detectUiLang('fa')).toBe('fa');
    expect(detectUiLang('fa-IR')).toBe('fa');
    expect(detectUiLang('de-DE')).toBe('en');
    expect(detectUiLang(undefined)).toBe('en');
  });
});

describe.each(Object.keys(UI_LANGS) as (keyof typeof UI_LANGS)[])('%s dictionary', (id) => {
  const dict = UI_LANGS[id].dict;
  it('has every English string, filled in, with the same placeholders', () => {
    const own = new Map(leaves(dict));
    for (const [key, text] of leaves(en)) {
      expect(own.get(key), key).toBeTruthy();
      expect(placeholders(own.get(key)!), key).toEqual(placeholders(text));
    }
    expect(own.size).toBe(leaves(en).length);
  });
});
