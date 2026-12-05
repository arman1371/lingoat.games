import type { LevelContent } from '../schema';
import { hello } from './u1-hello';
import { introduce } from './u2-introduce';
import { numbers } from './u3-numbers';
import { family } from './u4-family';
import { freetime } from './u5-freetime';
import { foodUnit } from './u6-food';
import { town } from './u7-town';
import { time } from './u8-time';

const units = [hello, introduce, numbers, family, freetime, foodUnit, town, time];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
