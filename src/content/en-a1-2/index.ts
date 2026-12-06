import type { LevelContent } from '../schema';
import { routine } from './u1-routine';
import { home } from './u2-home';
import { clothes } from './u3-clothes';
import { weather } from './u4-weather';
import { health } from './u5-health';
import { city } from './u6-city';
import { weekend } from './u7-weekend';
import { plans } from './u8-plans';

const units = [routine, home, clothes, weather, health, city, weekend, plans];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
export type { UnitContent } from '../a1-1/types';
