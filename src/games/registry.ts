import { lazy, type ComponentType } from 'react';
import type { GameType } from '@/content/schema';
import type { GameProps } from './types';

type Loader<T extends GameType> = () => Promise<{ default: ComponentType<GameProps<T>> }>;

/** One lazy-loaded component per engine; adding a game = a new folder + one line here + schema entry. */
export const gameLoaders: { [T in GameType]: Loader<T> } = {
  flashcards: () => import('./flashcards/Flashcards'),
  quiz: () => import('./quiz/Quiz'),
  memory: () => import('./memory/Memory'),
  listen: () => import('./listen/Listen'),
  spell: () => import('./spell/Spell'),
  sentence: () => import('./sentence/Sentence'),
  gapfill: () => import('./gapfill/Gapfill'),
  sortit: () => import('./sortit/Sortit'),
  conjugation: () => import('./conjugation/Conjugation'),
  blitz: () => import('./blitz/Blitz'),
  dialogue: () => import('./dialogue/Dialogue'),
  clock: () => import('./clock/Clock'),
  market: () => import('./market/Market'),
};

export const gameComponents = Object.fromEntries(
  (Object.keys(gameLoaders) as GameType[]).map((type) => [
    type,
    lazy(gameLoaders[type] as Loader<GameType>),
  ]),
) as unknown as { [T in GameType]: ComponentType<GameProps<T>> };
