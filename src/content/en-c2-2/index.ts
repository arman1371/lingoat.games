import type { LevelContent } from '../schema';
import { literature } from './u1-literature';
import { law } from './u2-law';
import { varieties } from './u3-varieties';
import { proverbs } from './u4-proverbs';
import { ethics } from './u5-ethics';
import { art } from './u6-art';
import { climate } from './u7-climate';
import { mastery } from './u8-mastery';

const units = [literature, law, varieties, proverbs, ethics, art, climate, mastery];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
