import type { LevelContent } from '../schema';
import { cohesion } from './u1-cohesion';
import { inversion } from './u2-inversion';
import { passive } from './u3-passive';
import { conditionals } from './u4-conditionals';
import { itThere } from './u5-it-there';
import { adjectives } from './u6-adjectives';
import { prepositions } from './u7-prepositions';
import { critique } from './u8-critique';

const units = [
  cohesion,
  inversion,
  passive,
  conditionals,
  itThere,
  adjectives,
  prepositions,
  critique,
];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
