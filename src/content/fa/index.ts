import common from './common';
import type { Dict } from './translate';

export type { Dict } from './translate';
export { translateDeep, hashText } from './translate';
export { default as COMMON_DICT } from './common';

type Loader = () => Promise<{ default: Dict }>;

/**
 * Persian packs, in teaching order. A level also uses the packs of the levels before it (the same
 * English word keeps its Persian meaning) and may override them where the word means something else
 * (orange the colour, not the fruit). Levels without a pack stay English. Each pack is its own chunk,
 * loaded only for Persian users.
 */
const LEVEL_DICTS: Readonly<Record<string, Loader>> = {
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

export const PERSIAN_LEVEL_IDS: readonly string[] = Object.keys(LEVEL_DICTS);

/** The entries a level's own pack defines. */
export async function loadOwnPersianLevel(levelId: string): Promise<Dict | undefined> {
  return (await LEVEL_DICTS[levelId]?.())?.default;
}

/** Everything the level's English text is translated with: shared patterns, earlier levels, then its own pack. */
export async function loadPersianLevel(levelId: string): Promise<Dict | undefined> {
  const upTo = PERSIAN_LEVEL_IDS.indexOf(levelId);
  if (upTo < 0) return undefined;
  const packs = await Promise.all(PERSIAN_LEVEL_IDS.slice(0, upTo + 1).map(loadOwnPersianLevel));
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
};

/** Mini lessons shown after a wrong answer. */
export const LESSON_DICT: Loader = () => import('./lessons');

export async function loadPersianGrammar(): Promise<Dict> {
  const packs = await Promise.all(Object.values(GRAMMAR_DICTS).map((load) => load()));
  return Object.assign({}, ...packs.map((m) => m.default));
}
