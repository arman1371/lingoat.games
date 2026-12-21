import { describe, expect, it } from 'vitest';
import { LEVELS } from '../levels';
import { label } from '../builders';
import { LevelContentSchema, type LevelContent } from '../schema';
import { englishStrings } from './fields';
import { LESSONS } from '../lessons';
import { GRAMMAR_TOPICS, UNIT_TOPICS } from '../grammar';
import {
  COMMON_DICT,
  FRENCH_LESSON_DICT,
  GRAMMAR_DICTS,
  LESSON_DICT,
  PERSIAN_LEVEL_IDS,
  loadOwnPersianLevel,
  loadPersianGrammar,
  loadPersianLevel,
} from './index';
import { hashText, translateDeep, translateString } from './translate';

const hasLetters = (s: string) => /[A-Za-z]/.test(s);
const ENGLISH_WORD = /\b(the|to|is|are|of|and|you|your|it|not|be|for|with|in|on|at)\b/i;
const ARABIC_SCRIPT = /[؀-ۿ]/;

function allStrings(level: LevelContent): Set<string> {
  const out = new Set<string>();
  const walk = (v: unknown): void => {
    if (typeof v === 'string') out.add(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(level);
  return out;
}

describe.each(PERSIAN_LEVEL_IDS)('Persian pack %s', (levelId) => {
  const load = async () => {
    const [{ default: level }, dict, own] = await Promise.all([
      LEVELS.find((l) => l.id === levelId)!.load!(),
      loadPersianLevel(levelId),
      loadOwnPersianLevel(levelId),
    ]);
    return { level, dict: dict!, own: own! };
  };

  it('translates every English string of the level', async () => {
    const { level, dict } = await load();
    const missing = [...englishStrings(level)].filter(
      (s) => hasLetters(s) && dict[s] === undefined && translateString(s, dict) === s,
    );
    expect(missing).toEqual([]);
  });

  it('has no stale entries', async () => {
    const { level, own: dict } = await load();
    const present = allStrings(level);
    const stale = Object.keys(dict).filter(
      (k) =>
        !(k in COMMON_DICT) &&
        !present.has(k) &&
        // the meaning inside a builder string such as "Type what you hear (e-mail address)"
        ![...present].some((s) => s.includes(k)) &&
        // a template is in use when it rewrites at least one string
        !(
          /\{\d\}/.test(k) && [...present].some((s) => translateString(s, { [k]: dict[k]! }) !== s)
        ),
    );
    expect(stale).toEqual([]);
  });

  it('never rewrites target-language text', async () => {
    const { level, own: dict } = await load();
    const target = new Set(level.vocab.flatMap((v) => [v.de, label(v)]));
    const clashes = Object.keys(dict).filter((k) => target.has(k) && dict[k] !== k);
    expect(clashes).toEqual([]);
  });

  it('writes Persian (or German terms and numbers, never leftover English)', async () => {
    const { own: dict } = await load();
    const odd = Object.entries(dict).filter(
      ([k, v]) => v.trim() === '' || (v !== k && !ARABIC_SCRIPT.test(v) && ENGLISH_WORD.test(v)),
    );
    expect(odd).toEqual([]);
  });

  it('keeps the translated level valid', async () => {
    const { level, dict } = await load();
    expect(() => LevelContentSchema.parse(translateDeep(level, dict))).not.toThrow();
  });
});

describe('Persian mini lessons', () => {
  // English mini lessons are already written in Persian
  const german = Object.entries(LESSONS).filter(
    ([id]) => !id.startsWith('fr-') && !id.startsWith('en-'),
  );
  const french = Object.entries(LESSONS).filter(([id]) => id.startsWith('fr-'));

  it('translate every German mini lesson (title and rule)', async () => {
    const { default: dict } = await LESSON_DICT();
    const missing = german
      .flatMap(([, l]) => [l.title, l.rule])
      .filter((s) => dict[s] === undefined);
    expect(missing).toEqual([]);
  });

  it('have no stale German entries', async () => {
    const { default: dict } = await LESSON_DICT();
    const present = new Set<string>(german.flatMap(([, l]) => [l.title, l.rule]));
    expect(Object.keys(dict).filter((k) => !present.has(k))).toEqual([]);
  });

  it('translate every French mini lesson (title and rule)', async () => {
    const { default: dict } = await FRENCH_LESSON_DICT();
    const missing = french
      .flatMap(([, l]) => [l.title, l.rule])
      .filter((s) => dict[s] === undefined);
    expect(missing).toEqual([]);
  });

  it('have no stale French entries', async () => {
    const { default: dict } = await FRENCH_LESSON_DICT();
    const present = new Set<string>(french.flatMap(([, l]) => [l.title, l.rule]));
    expect(Object.keys(dict).filter((k) => !present.has(k))).toEqual([]);
  });
});

/** Keys whose strings are always English prose in the grammar topics (cells and list items are mixed with German). */
const GRAMMAR_ENGLISH_KEYS = new Set([
  'title',
  'tagline',
  'summary',
  'heading',
  'text',
  'caption',
  'en',
  'question',
]);
/** Headings such as "nachdem" or "ein Kollege / der Kollege" are German terms and may stay untranslated. */
const ENGLISH_PROSE =
  /\b(the|to|is|are|of|and|you|your|it|not|with|for|what|which|how|who|where|this|that|from|have|has|can|will|we|he|she|they|my|when|then|after|before|every|each|any|some|more|most|only|also|but|if|yes|do|does)\b/i;
const SKIPPED = new Set([
  'id',
  'type',
  'level',
  'related',
  'sources',
  'example',
  'highlightRow',
  'de',
  'kind',
]);

function grammarStrings(
  value: unknown,
  key = '',
  out = { all: new Set<string>(), prose: new Set<string>() },
) {
  if (typeof value === 'string') {
    out.all.add(value);
    if (GRAMMAR_ENGLISH_KEYS.has(key)) out.prose.add(value);
  } else if (Array.isArray(value)) value.forEach((v) => grammarStrings(v, key, out));
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) if (!SKIPPED.has(k)) grammarStrings(v, k, out);
  return out;
}

describe('Persian grammar lessons', () => {
  const load = async (level: string) => (await GRAMMAR_DICTS[level]!()).default;
  const topicsOf = (level: string) => GRAMMAR_TOPICS.filter((t) => t.level === level);

  it('never gives two English strings the same key', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const t of GRAMMAR_TOPICS) {
      for (const s of grammarStrings(t).all) {
        const h = hashText(s);
        if (seen.has(h) && seen.get(h) !== s) clashes.push(s);
        seen.set(h, s);
      }
    }
    expect(clashes).toEqual([]);
  });

  describe.each(Object.keys(GRAMMAR_DICTS))('pack %s', (level) => {
    it('translates every English sentence of its lessons', async () => {
      const dict = await loadPersianGrammar();
      const missing = [...grammarStrings(topicsOf(level)).prose].filter(
        (s) => ENGLISH_PROSE.test(s) && dict[hashText(s)] === undefined,
      );
      expect(missing).toEqual([]);
    });

    it('has no stale entries', async () => {
      const dict = await load(level);
      const used = new Set(
        [...grammarStrings(GRAMMAR_TOPICS).all, ...grammarStrings(UNIT_TOPICS).all].map(hashText),
      );
      expect(Object.keys(dict).filter((k) => !used.has(k))).toEqual([]);
    });

    it('writes Persian', async () => {
      const dict = await load(level);
      expect(Object.values(dict).filter((v) => v.trim() === '')).toEqual([]);
    });
  });
});
