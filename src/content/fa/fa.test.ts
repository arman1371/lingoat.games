import { describe, expect, it } from 'vitest';
import { LEVELS } from '../levels';
import { label } from '../builders';
import { LevelContentSchema, type LevelContent } from '../schema';
import { englishStrings } from './fields';
import { LESSONS } from '../lessons';
import {
  COMMON_DICT,
  LESSON_DICT,
  PERSIAN_LEVEL_IDS,
  loadOwnPersianLevel,
  loadPersianLevel,
} from './index';
import { translateDeep, translateString } from './translate';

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

  it('never rewrites German text', async () => {
    const { level, own: dict } = await load();
    const german = new Set(level.vocab.flatMap((v) => [v.de, label(v)]));
    const clashes = Object.keys(dict).filter((k) => german.has(k) && dict[k] !== k);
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
  const german = Object.entries(LESSONS).filter(([id]) => !id.startsWith('fr-'));

  it('translate every German mini lesson (title and rule)', async () => {
    const { default: dict } = await LESSON_DICT();
    const missing = german
      .flatMap(([, l]) => [l.title, l.rule])
      .filter((s) => dict[s] === undefined);
    expect(missing).toEqual([]);
  });

  it('have no stale entries', async () => {
    const { default: dict } = await LESSON_DICT();
    const present = new Set<string>(german.flatMap(([, l]) => [l.title, l.rule]));
    expect(Object.keys(dict).filter((k) => !present.has(k))).toEqual([]);
  });
});
