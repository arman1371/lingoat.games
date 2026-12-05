import { useEffect } from 'react';
import { UI_LANGS } from '@/i18n/langs';
import { resolveReducedMotion, resolveTheme, useSettingsStore } from '@/store/settingsStore';

/** Applies theme + reduced-motion settings to <html>, following OS changes while on "system". */
export function useApplySettings() {
  const theme = useSettingsStore((s) => s.theme);
  const motion = useSettingsStore((s) => s.motion);
  const uiLang = useSettingsStore((s) => s.uiLang);

  useEffect(() => {
    document.documentElement.lang = uiLang;
    document.documentElement.dir = UI_LANGS[uiLang].dir;
  }, [uiLang]);

  useEffect(() => {
    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      const root = document.documentElement;
      root.dataset.theme = resolveTheme(theme, dark.matches);
      root.dataset.reducedMotion = String(resolveReducedMotion(motion, reduced.matches));
    };
    apply();
    dark.addEventListener?.('change', apply);
    reduced.addEventListener?.('change', apply);
    return () => {
      dark.removeEventListener?.('change', apply);
      reduced.removeEventListener?.('change', apply);
    };
  }, [theme, motion]);
}
