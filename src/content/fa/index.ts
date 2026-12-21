import common from './common';
import type { Dict } from './translate';

export type { Dict } from './translate';
export { translateDeep, hashText } from './translate';
export { default as COMMON_DICT } from './common';

type Loader = () => Promise<{ default: Dict }>;

/**
 * Persian packs, in teaching order per language. A level also uses the packs of the earlier levels
 * of the same language (the same English word keeps its Persian meaning) and may override them where
 * the word means something else (orange the colour, not the fruit). Each pack is its own chunk,
 * loaded only for Persian users.
 */
const GERMAN_LEVEL_DICTS: Readonly<Record<string, Loader>> = {
  'a1-1': () => import('./a1-1'),
  'a1-2': () => import('./a1-2'),
  'a2-1': () => import('./a2-1'),
  'a2-2': () => import('./a2-2'),
  'b1-1': () => import('./b1-1'),
  'b1-2': () => import('./b1-2'),
  'b2-1': () => import('./b2-1'),
  'b2-2': () => import('./b2-2'),
  'c1-1': () => import('./c1-1'),
  'c1-2': () => import('./c1-2'),
  'c2-1': () => import('./c2-1'),
  'c2-2': () => import('./c2-2'),
};

const FRENCH_LEVEL_DICTS: Readonly<Record<string, Loader>> = {
  'fr-a1-1': () => import('./fr-a1-1'),
  'fr-a1-2': () => import('./fr-a1-2'),
  'fr-a2-1': () => import('./fr-a2-1'),
  'fr-a2-2': () => import('./fr-a2-2'),
  'fr-b1-1': () => import('./fr-b1-1'),
  'fr-b1-2': () => import('./fr-b1-2'),
  'fr-b2-1': () => import('./fr-b2-1'),
  'fr-b2-2': () => import('./fr-b2-2'),
  'fr-c1-1': () => import('./fr-c1-1'),
  'fr-c1-2': () => import('./fr-c1-2'),
  'fr-c2-1': () => import('./fr-c2-1'),
  'fr-c2-2': () => import('./fr-c2-2'),
};

const LEVEL_DICTS: Readonly<Record<string, Loader>> = {
  ...GERMAN_LEVEL_DICTS,
  ...FRENCH_LEVEL_DICTS,
};

const GERMAN_PERSIAN_LEVEL_IDS: readonly string[] = Object.keys(GERMAN_LEVEL_DICTS);
const FRENCH_PERSIAN_LEVEL_IDS: readonly string[] = Object.keys(FRENCH_LEVEL_DICTS);

export const PERSIAN_LEVEL_IDS: readonly string[] = Object.keys(LEVEL_DICTS);

/** The entries a level's own pack defines. */
export async function loadOwnPersianLevel(levelId: string): Promise<Dict | undefined> {
  return (await LEVEL_DICTS[levelId]?.())?.default;
}

/** Everything the level's English text is translated with: shared patterns, earlier levels of the same language, then its own pack. */
export async function loadPersianLevel(levelId: string): Promise<Dict | undefined> {
  const chain = levelId.startsWith('fr-') ? FRENCH_PERSIAN_LEVEL_IDS : GERMAN_PERSIAN_LEVEL_IDS;
  const upTo = chain.indexOf(levelId);
  if (upTo < 0) return undefined;
  const packs = await Promise.all(chain.slice(0, upTo + 1).map(loadOwnPersianLevel));
  return Object.assign({}, common, ...packs);
}

/**
 * Full grammar lessons, one pack per grammar file (by level). Unlike the level packs these are keyed by
 * `hashText(English)` – see translate.ts – and also carry the unit notes.
 */
export const GRAMMAR_DICTS: Readonly<Record<string, Loader>> = {
  'a1-1': () => import('./grammar-a1-1'),
  'a1-2': () => import('./grammar-a1-2'),
  'a2-1': () => import('./grammar-a2-1'),
  'a2-2': () => import('./grammar-a2-2'),
  'b1-1': () => import('./grammar-b1-1'),
  'b1-2': () => import('./grammar-b1-2'),
  'b2-1': () => import('./grammar-b2-1'),
  'b2-2': () => import('./grammar-b2-2'),
  'c1-1': () => import('./grammar-c1-1'),
  'c1-2': () => import('./grammar-c1-2'),
  'c2-1': () => import('./grammar-c2-1'),
  'c2-2': () => import('./grammar-c2-2'),
  notes: () => import('./grammar-notes'),
  'fr-a1-1': () => import('./grammar-fr-a1-1'),
  'fr-a1-2': () => import('./grammar-fr-a1-2'),
  'fr-a2-1': () => import('./grammar-fr-a2-1'),
  'fr-a2-2': () => import('./grammar-fr-a2-2'),
  'fr-b1-1': () => import('./grammar-fr-b1-1'),
  'fr-b1-2': () => import('./grammar-fr-b1-2'),
  'fr-b2-1': () => import('./grammar-fr-b2-1'),
  'fr-b2-2': () => import('./grammar-fr-b2-2'),
  'fr-c1-1': () => import('./grammar-fr-c1-1'),
  'fr-c1-2': () => import('./grammar-fr-c1-2'),
  'fr-c2-1': () => import('./grammar-fr-c2-1'),
  'fr-c2-2': () => import('./grammar-fr-c2-2'),
  'fr-notes': () => import('./grammar-fr-notes'),
};

/** Mini lessons shown after a wrong answer (German and French). */
export const LESSON_DICT: Loader = () => import('./lessons');
export const FRENCH_LESSON_DICT: Loader = () => import('./lessons-fr');

export async function loadPersianLessons(): Promise<Dict> {
  const [de, fr] = await Promise.all([LESSON_DICT(), FRENCH_LESSON_DICT()]);
  return Object.assign({}, de.default, fr.default);
}

export async function loadPersianGrammar(): Promise<Dict> {
  const packs = await Promise.all(Object.values(GRAMMAR_DICTS).map((load) => load()));
  return Object.assign({}, ...packs.map((m) => m.default));
}
