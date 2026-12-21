import type { LevelContent } from '../schema';
import { register } from './u1-register';
import { rhetoric } from './u2-rhetoric';
import { metaphor } from './u3-metaphor';
import { syntax } from './u4-syntax';
import { pragmatics } from './u5-pragmatics';
import { modality } from './u6-modality';
import { media } from './u7-media';
import { morphology } from './u8-morphology';

const units = [register, rhetoric, metaphor, syntax, pragmatics, modality, media, morphology];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
