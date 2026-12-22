import { A11_TOPICS } from './a1-1';
import { A12_TOPICS } from './a1-2';
import { A21_TOPICS } from './a2-1';
import { A22_TOPICS } from './a2-2';
import { B11_TOPICS } from './b1-1';
import { B12_TOPICS } from './b1-2';
import { B21_TOPICS } from './b2-1';
import { B22_TOPICS } from './b2-2';
import { C11_TOPICS } from './c1-1';
import { C12_TOPICS } from './c1-2';
import { C21_TOPICS } from './c2-1';
import { C22_TOPICS } from './c2-2';
import { EN11_TOPICS } from './en-a1-1';
import { EN12_TOPICS } from './en-a1-2';
import { EN21_TOPICS } from './en-a2-1';
import { EN22_TOPICS } from './en-a2-2';
import { ENB11_TOPICS } from './en-b1-1';
import { ENB12_TOPICS } from './en-b1-2';
import { ENB21_TOPICS } from './en-b2-1';
import { ENB22_TOPICS } from './en-b2-2';
import { ENC11_TOPICS } from './en-c1-1';
import { ENC12_TOPICS } from './en-c1-2';
import { ENC21_TOPICS } from './en-c2-1';
import { ENC22_TOPICS } from './en-c2-2';
import { FR11_TOPICS } from './fr-a1-1';
import { FR11_TOPICS_B } from './fr-a1-1-b';
import { FR22B_TOPICS } from './fr-b2-2';
import { FR22B_TOPICS_B } from './fr-b2-2-b';
import { FR22B_TOPICS_C } from './fr-b2-2-c';
import { FR_B11_TOPICS } from './fr-b1-1';
import { FRC21_TOPICS } from './fr-c2-1';
import { FR12_TOPICS } from './fr-a1-2';
import { FRB12_TOPICS } from './fr-b1-2';
import { FR21_TOPICS } from './fr-a2-1';
import { FR21_TOPICS_B } from './fr-a2-1-b';
import { FR22_TOPICS } from './fr-a2-2';
import { FRC12_TOPICS } from './fr-c1-2';
import { FRC12_TOPICS_B } from './fr-c1-2-b';
import { FRC11_TOPICS } from './fr-c1-1';
import { FRB21_TOPICS } from './fr-b2-1';
import { FRC22_TOPICS } from './fr-c2-2';
import type { GrammarTopic, UnitTopicRef } from './schema';
import { UNIT_TOPICS } from './unitTopics';

export type { Block, GrammarTopic, Section, UnitTopicRef } from './schema';
export { UNIT_TOPICS };

/** Every written lesson, in teaching order. Topics are added level by level. */
export const GRAMMAR_TOPICS: readonly GrammarTopic[] = [
  ...A11_TOPICS,
  ...A12_TOPICS,
  ...A21_TOPICS,
  ...A22_TOPICS,
  ...B11_TOPICS,
  ...B12_TOPICS,
  ...B21_TOPICS,
  ...B22_TOPICS,
  ...C11_TOPICS,
  ...C12_TOPICS,
  ...C21_TOPICS,
  ...C22_TOPICS,
  ...FR11_TOPICS,
  ...FR11_TOPICS_B,
  ...FR22B_TOPICS,
  ...FR22B_TOPICS_B,
  ...FR22B_TOPICS_C,
  ...FRC21_TOPICS,
  ...FR12_TOPICS,
  ...FR21_TOPICS,
  ...FR21_TOPICS_B,
  ...FR22_TOPICS,
  ...FRC12_TOPICS,
  ...FRC12_TOPICS_B,
  ...FRC11_TOPICS,
  ...FRB21_TOPICS,
  ...FR_B11_TOPICS,
  ...FRB12_TOPICS,
  ...FRC22_TOPICS,
  ...EN11_TOPICS,
  ...EN12_TOPICS,
  ...EN21_TOPICS,
  ...EN22_TOPICS,
  ...ENB11_TOPICS,
  ...ENB12_TOPICS,
  ...ENB21_TOPICS,
  ...ENB22_TOPICS,
  ...ENC11_TOPICS,
  ...ENC12_TOPICS,
  ...ENC21_TOPICS,
  ...ENC22_TOPICS,
];

/** Lookup helpers over a set of topics; the Persian overlay builds a second set from translated copies. */
export function createGrammar(
  topics: readonly GrammarTopic[],
  unitTopics: Record<string, UnitTopicRef[]>,
) {
  const byId: ReadonlyMap<string, GrammarTopic> = new Map(topics.map((t) => [t.id, t]));
  return {
    GRAMMAR_TOPICS: topics,
    UNIT_TOPICS: unitTopics,
    GRAMMAR_TOPIC_BY_ID: byId,
    grammarTopic: (id: string | undefined): GrammarTopic | undefined =>
      id ? byId.get(id) : undefined,
    /** The topics a unit teaches, with the unit's note; topics that are not written yet are left out. */
    topicsOfUnit: (unitId: string): { topic: GrammarTopic; note?: string }[] =>
      (unitTopics[unitId] ?? []).flatMap((ref: UnitTopicRef) => {
        const topic = byId.get(ref.topic);
        return topic ? [{ topic, note: ref.note }] : [];
      }),
    /** Units that link to a topic, in unit-id order of the mapping. */
    unitsOfTopic: (id: string): string[] =>
      Object.entries(unitTopics)
        .filter(([, refs]) => refs.some((r) => r.topic === id))
        .map(([unitId]) => unitId),
  };
}

export const { GRAMMAR_TOPIC_BY_ID, grammarTopic, topicsOfUnit, unitsOfTopic } = createGrammar(
  GRAMMAR_TOPICS,
  UNIT_TOPICS,
);
