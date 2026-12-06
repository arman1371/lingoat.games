import type { LevelContent } from '../schema';
import { compare } from './u2-compare';
import { experience } from './u3-experience';
import { trips } from './u1-trips';
import { rulesUnit } from './u4-rules';
import { quantity } from './u5-quantity';
import { hotelUnit } from './u6-hotel';
import { weatherUnit } from './u7-weather';
import { manner } from './u8-manner';

const units = [trips, compare, experience, rulesUnit, quantity, hotelUnit, weatherUnit, manner];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
export type { UnitContent } from '../a1-1/types';
