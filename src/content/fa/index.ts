import type { Dict } from './translate';

export type { Dict } from './translate';
export { translateDeep } from './translate';

type Loader = () => Promise<{ default: Dict }>;

/** Persian packs by level id; levels without one stay English. Each is its own chunk, loaded only for Persian users. */
const LEVEL_DICTS: Readonly<Record<string, Loader>> = {
  'a1-1': () => import('./a1-1'),
};

export const PERSIAN_LEVEL_IDS: readonly string[] = Object.keys(LEVEL_DICTS);

export async function loadPersianLevel(levelId: string): Promise<Dict | undefined> {
  return (await LEVEL_DICTS[levelId]?.())?.default;
}

/** Full grammar lessons and the unit notes, one pack per grammar file; merged into one dictionary. */
export const GRAMMAR_DICTS: readonly Loader[] = [];

/** Mini lessons shown after a wrong answer. */
export const LESSON_DICT: Loader = () => import('./lessons');

export async function loadPersianGrammar(): Promise<Dict> {
  const packs = await Promise.all(GRAMMAR_DICTS.map((load) => load()));
  return Object.assign({}, ...packs.map((m) => m.default));
}
