import type { LevelContent } from '../schema';
import { hypothetical } from './u1-hypothetical';
import { detective } from './u2-detective';
import { reports } from './u3-reports';
import { forecast } from './u4-forecast';
import { contrast } from './u5-contrast';
import { clauses } from './u6-clauses';
import { nouns } from './u7-nouns';
import { workplace } from './u8-workplace';

const units = [hypothetical, detective, reports, forecast, contrast, clauses, nouns, workplace];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
