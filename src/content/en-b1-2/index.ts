import type { LevelContent } from '../schema';
import { regrets } from './u1-regrets';
import { gossip } from './u2-gossip';
import { asking } from './u3-asking';
import { chat } from './u4-chat';
import { habits } from './u5-habits';
import { places } from './u6-places';
import { plans } from './u7-plans';
import { repairs } from './u8-repairs';

const units = [regrets, gossip, asking, chat, habits, places, plans, repairs];

const content: LevelContent = {
  units: units.map((u) => u.unit),
  vocab: units.flatMap((u) => u.vocab),
  activities: units.flatMap((u) => u.activities),
};

export default content;
