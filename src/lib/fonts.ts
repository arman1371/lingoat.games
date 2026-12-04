/** Fonts shipped with the app (self-hosted via Fontsource). All SIL OFL 1.1: keep the licence text and credit for every one. */
export interface FontCredit {
  name: string;
  /** npm package that bundles it; `fonts.test.ts` checks every `@fontsource*` dependency is listed here. */
  pkg: string;
  copyright: string;
  /** Licence text served from `public/`, copied from the package's own LICENSE file. */
  licenseUrl: string;
}

export const FONT_CREDITS: readonly FontCredit[] = [
  {
    name: 'Fredoka',
    pkg: '@fontsource-variable/fredoka',
    copyright: 'Copyright 2016 The Fredoka Project Authors',
    licenseUrl: '/licenses/fonts/fredoka.txt',
  },
  {
    name: 'Plus Jakarta Sans',
    pkg: '@fontsource-variable/plus-jakarta-sans',
    copyright: 'Copyright 2020 The Plus Jakarta Sans Project Authors',
    licenseUrl: '/licenses/fonts/plus-jakarta-sans.txt',
  },
  {
    name: 'Vazirmatn',
    pkg: '@fontsource-variable/vazirmatn',
    copyright: 'Copyright 2015 The Vazirmatn Project Authors',
    licenseUrl: '/licenses/fonts/vazirmatn.txt',
  },
];
