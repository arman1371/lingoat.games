import type { EnglishPronoun } from '@/lib/persons';
import {
  activity,
  byDe,
  flashcards,
  listen,
  memory,
  quizDeEn,
  unit as baseUnit,
  type Meta,
} from '../builders';
import type { LessonId } from '../lessons';
import type { Activity, ConfigOf, Vocab } from '../schema';
import type { TagId } from '../tags';

export { activity, byDe };
export type { UnitContent } from './types';

/**
 * Authoring helpers of the English course. The learned word is the `de` field (English text), the
 * meaning is the `en` field (Persian): this course is written for Persian speakers, so every title,
 * hint and explanation is Persian and every example sentence is English.
 */
export const unitEn = (u: Parameters<typeof baseUnit>[0]) => baseUnit({ levelId: 'en-a1-1', ...u });

export const meta = (
  title: string,
  description: string,
  tags: TagId[],
  difficulty: 1 | 2 | 3,
  estMinutes: number,
  lesson?: LessonId,
): Meta => ({ title, description, tags, difficulty, estMinutes, ...(lesson ? { lesson } : {}) });

/** A wrong option, or `[option, why]`: the sentence shown as a hint after that mistake. */
export type Wrong = string | readonly [option: string, why: string];

const split = (wrong: readonly Wrong[]) => {
  const options = wrong.map((w) => (typeof w === 'string' ? w : w[0]));
  const why = Object.fromEntries(
    wrong.flatMap((w) => (typeof w === 'string' ? [] : [[w[0], w[1]]])),
  );
  return { options, why: Object.keys(why).length > 0 ? why : undefined };
};

/** Gap fill with answer chips: right answer first, then the wrong options. */
export const g = (
  id: string,
  text: string,
  answer: string,
  wrong: readonly Wrong[],
  translation: string,
  explanation?: string,
) => {
  const { options, why } = split(wrong);
  return {
    id,
    text,
    answer,
    options: [answer, ...options],
    translation,
    ...(explanation ? { explanation } : {}),
    ...(why ? { why } : {}),
  };
};

type Question = ConfigOf<'quiz'>['questions'][number];

/** Quiz question: right answer first, then the wrong options (the engine shuffles). */
export const q = (
  id: string,
  prompt: string,
  answer: string,
  wrong: readonly Wrong[],
  explanation?: string,
  extra: { emoji?: string; speak?: string } = {},
): Question => {
  const { options, why } = split(wrong);
  return {
    id,
    prompt,
    answer,
    options: [answer, ...options],
    ...(explanation ? { explanation } : {}),
    ...(why ? { why } : {}),
    ...extra,
  };
};

/** Quiz question about an English sentence: it is read aloud as well. */
export const qs = (
  id: string,
  prompt: string,
  answer: string,
  wrong: readonly Wrong[],
  explanation?: string,
): Question => q(id, prompt, answer, wrong, explanation, { speak: prompt });

export const sent = (
  id: string,
  translation: string,
  words: string[],
  opts: { extra?: string[]; alsoAccept?: string[]; explanation?: string } = {},
) => ({ id, translation, words, ...opts });

export const tf = (id: string, text: string, isTrue: boolean, explanation?: string) => ({
  id,
  text,
  isTrue,
  ...(explanation ? { explanation } : {}),
});

type Turn = ConfigOf<'dialogue'>['scenes'][number]['turns'][number];

export const say = (who: string, text: string, translation: string): Turn => ({
  kind: 'npc',
  who,
  text,
  translation,
});

export const you = (right: string, ...wrong: [text: string, feedback: string][]): Turn => ({
  kind: 'you',
  options: [
    { text: right, correct: true },
    ...wrong.map(([text, feedback]) => ({ text, correct: false, feedback })),
  ],
});

/** Sort-it cards: [English text, bucket, Persian meaning] rows; ids are generated. */
export const cards = (prefix: string, rows: readonly (readonly [string, string, string])[]) =>
  rows.map(([text, bucket, translation], i) => ({
    id: `${prefix}${i + 1}`,
    text,
    bucket,
    speak: text,
    translation,
  }));

/** Listen-and-pick item: the English sentence is spoken, the options are Persian meanings. */
export const heard = (id: string, speak: string, answer: string, wrong: readonly string[]) => ({
  id,
  speak,
  answer,
  options: [answer, ...wrong],
});

type SixForms = readonly [string, string, string, string, string, string];

/** Conjugation table with the six forms written by hand: I, you, he/she/it, we, you (pl.), they. */
export const enForms = (
  id: string,
  verb: string,
  meaning: string,
  forms: SixForms,
  blanks: EnglishPronoun[],
): ConfigOf<'conjugation'>['tables'][number] => ({
  id,
  verb,
  meaning,
  forms: {
    I: forms[0],
    you: forms[1],
    'he/she/it': forms[2],
    we: forms[3],
    'you (pl.)': forms[4],
    they: forms[5],
  },
  blanks,
});

/** Spell row: [mode, answer, Persian hint, emoji] — the hint must be unique inside the activity. */
type SpellRow = readonly [mode: 'unscramble' | 'type', answer: string, hint: string, emoji: string];

interface VocabGroup {
  title: string;
  description: string;
  words: readonly Vocab[];
}

/**
 * The six vocabulary games every unit starts with: flashcards of group A, a meaning quiz, flashcards
 * of group B, a memory board, a listening game and a spelling game.
 */
export function vocabGames(
  U: string,
  topic: TagId,
  o: { a: VocabGroup; b: VocabGroup; listen: string[]; spell: SpellRow[] },
): Activity[] {
  const all = [...o.a.words, ...o.b.words];
  return [
    activity(
      U,
      'flash-a',
      'flashcards',
      meta(o.a.title, o.a.description, ['vocabulary', topic], 1, 4),
      flashcards(o.a.words),
    ),
    activity(
      U,
      'quiz-meaning',
      'quiz',
      meta('معنی‌اش چیست؟', 'معنی فارسی هر واژه را انتخاب کن.', ['vocabulary', topic], 1, 3),
      quizDeEn(o.a.words, all, 4),
    ),
    activity(
      U,
      'flash-b',
      'flashcards',
      meta(o.b.title, o.b.description, ['vocabulary', topic], 1, 3),
      flashcards(o.b.words),
    ),
    activity(
      U,
      'memory',
      'memory',
      meta(
        'حافظه‌ی واژه‌ها',
        'واژه‌ی انگلیسی را با معنی فارسی‌اش جفت کن.',
        ['vocabulary', topic],
        2,
        3,
      ),
      memory(o.b.words.slice(0, 8)),
    ),
    activity(
      U,
      'listen',
      'listen',
      meta(
        'گوش کن و انتخاب کن',
        'واژه را بشنو و معنی‌اش را انتخاب کن.',
        ['listening', topic],
        2,
        3,
      ),
      listen(byDe(all, ...o.listen), all),
    ),
    activity(
      U,
      'spell',
      'spell',
      meta('املای واژه‌ها', 'حرف‌ها را مرتب کن یا واژه را بنویس.', ['spelling', topic], 2, 3),
      {
        items: o.spell.map(([mode, answer, hint, emoji], i) => ({
          id: `sp${i + 1}`,
          mode,
          answer,
          hint,
          emoji,
          speak: answer,
        })),
      },
    ),
  ];
}
