import { GAME_TYPES } from '@/content/gameTypes';
import { t } from '@/i18n';
import { gameComponents } from './registry';

describe('game registry', () => {
  it('has an engine, help text and label for every game type', () => {
    for (const type of GAME_TYPES) {
      expect(gameComponents[type], type).toBeDefined();
      expect(t(`play.help.${type}`), type).toMatch(/\w+/);
      expect(t(`gameTypes.${type}`), type).toMatch(/\w+/);
    }
  });
});
