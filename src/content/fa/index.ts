import type { Dict } from './translate';

export type { Dict } from './translate';
export { translateDeep } from './translate';

/** Persian packs by level id; levels without one stay English. Each is its own chunk, loaded only for Persian users. */
const LEVEL_DICTS: Readonly<Record<string, () => Promise<{ default: Dict }>>> = {
  'a1-1': () => import('./a1-1'),
};

export const PERSIAN_LEVEL_IDS: readonly string[] = Object.keys(LEVEL_DICTS);

export async function loadPersianLevel(levelId: string): Promise<Dict | undefined> {
  return (await LEVEL_DICTS[levelId]?.())?.default;
}
