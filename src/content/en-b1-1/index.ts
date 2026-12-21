import type { LevelContent } from '../schema';
import { news } from './u1-news';
import { lately } from './u2-lately';
import { childhood } from './u3-childhood';
import { story } from './u4-story';
import { made } from './u5-made';
import { shop } from './u6-shop';
import { travel } from './u7-travel';
import { dreams } from './u8-dreams';

const units = [news, lately, childhood, story, made, shop, travel, dreams];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
export type { UnitContent } from '../a1-1/types';
