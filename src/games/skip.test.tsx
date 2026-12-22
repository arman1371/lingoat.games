import { screen } from '@testing-library/react';
import a11 from '@/content/a1-1';
import { getItems } from '@/content/items';
import type { GameType } from '@/content/schema';
import { renderGame } from '@/test/render';
import { gameLoaders } from './registry';

/** Engines that ask one question after another; flashcards ("Again") and memory (a board) have no skip. */
const SKIPPABLE: GameType[] = [
  'quiz',
  'listen',
  'gapfill',
  'spell',
  'sentence',
  'sortit',
  'conjugation',
  'clock',
  'market',
  'dialogue',
  'blitz',
];

describe('skip a question', () => {
  it.each(SKIPPABLE)('%s: skipping every question finishes the round as mistakes', async (type) => {
    const activity = a11.activities.find((a) => a.gameType === type)!;
    const { default: Game } = await gameLoaders[type]();
    const { user, onFinish } = renderGame(Game as never, activity.config as never);
    if (type === 'blitz') await user.click(screen.getByTestId('blitz-start'));

    const total = getItems(activity).length;
    for (let i = 0; i < total; i++) await user.click(screen.getByTestId('skip'));

    expect(onFinish).toHaveBeenCalledTimes(1);
    const result = onFinish.mock.calls[0]![0];
    expect(result).toMatchObject({ correct: 0, total });
    expect(result.mistakes).toHaveLength(total);
  });
});
