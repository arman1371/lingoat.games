import type { LevelContent } from '../schema';
import { inversion } from './u1-inversion';
import { emphasis } from './u2-emphasis';
import { hedging } from './u3-hedging';
import { formal } from './u4-formal';
import { clauses } from './u5-clauses';
import { idioms } from './u6-idioms';
import { wordbuilding } from './u7-wordbuilding';
import { subjunctive } from './u8-subjunctive';

const units = [inversion, emphasis, hedging, formal, clauses, idioms, wordbuilding, subjunctive];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
