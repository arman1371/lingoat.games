import type { LevelContent } from '../schema';
import { jobs } from './u1-jobs';
import { office } from './u2-office';
import { doctor } from './u3-doctor';
import { lifestyle } from './u4-lifestyle';
import { compare } from './u5-compare';
import { best } from './u6-best';
import { people } from './u7-people';
import { future } from './u8-future';

const units = [jobs, office, doctor, lifestyle, compare, best, people, future];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
export type { UnitContent } from '../a1-1/types';
