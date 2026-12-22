import type { LevelContent } from '../schema';
import { tenses } from './u1-tenses';
import { modals } from './u2-modals';
import { phrasals } from './u3-phrasals';
import { clauses } from './u4-clauses';
import { argument } from './u5-argument';
import { verbs } from './u6-verbs';
import { comparison } from './u7-comparison';
import { reporting } from './u8-reporting';

const units = [tenses, modals, phrasals, clauses, argument, verbs, comparison, reporting];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
