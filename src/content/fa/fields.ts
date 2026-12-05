import type { LevelContent } from '../schema';

/**
 * Paths (array indices dropped) of the fields a level pack writes in English. Everything else (German
 * words and sentences, ids, tags) must never be translated. Fields that mix German and English by game
 * (quiz options, flashcard sides, memory pairs…) are not listed: their English comes from `vocab.en`,
 * the builders' fixed strings or one of these fields, and `translateDeep` replaces it by value.
 */
const ENGLISH_PATH =
  /^(unit\.(subtitle|goals|grammar|vocabFields)|vocab\.(en|field)|act\.(title|description)|act\.config\.(.*\.)?(note|explanation|hint|translation|meaning|feedback|instruction|setting|why\..*|scenes\.title))$/;

/** Every English string of a level that needs a Persian counterpart. */
export function englishStrings(level: LevelContent): Set<string> {
  const out = new Set<string>();
  const walk = (v: unknown, path: string): void => {
    if (typeof v === 'string') {
      if (ENGLISH_PATH.test(path)) out.add(v);
    } else if (Array.isArray(v)) v.forEach((x) => walk(x, path));
    else if (v && typeof v === 'object')
      for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
  };
  walk(level.units, 'unit');
  walk(level.vocab, 'vocab');
  walk(level.activities, 'act');
  return out;
}
