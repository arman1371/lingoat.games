import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { buildIndex, type ContentIndex } from './index';
import { LEVELS } from './levels';
import type { LevelContent, LevelMeta } from './schema';
import { loadPersianLevel, translateDeep } from './fa';
import { setPersianTagLabels } from '@/lib/localize';
import { useSettingsStore } from '@/store/settingsStore';

/** German and French courses explain in Persian when the app language is Persian (English is already Persian). */
async function loadLevel(level: LevelMeta, uiLang: string): Promise<LevelContent> {
  const { default: content } = await level.load!();
  if (uiLang !== 'fa' || (level.language !== 'de' && level.language !== 'fr')) return content;
  const dict = await loadPersianLevel(level.id);
  return dict ? translateDeep(content, dict) : content;
}

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; index: ContentIndex };

const ContentContext = createContext<State>({ status: 'loading' });

interface Props {
  children: ReactNode;
  /** Inject content directly (tests, storybook). */
  content?: readonly LevelContent[];
  levels?: readonly LevelMeta[];
}

export function ContentProvider({ children, content, levels = LEVELS }: Props) {
  const uiLang = useSettingsStore((s) => s.uiLang);
  const [state, setState] = useState<State>(() =>
    content ? { status: 'ready', index: buildIndex(content) } : { status: 'loading' },
  );

  useEffect(() => {
    if (content) return;
    let cancelled = false;
    const tagPack =
      uiLang === 'fa'
        ? import('./fa/tags-fr').then((m) => setPersianTagLabels(m.default))
        : Promise.resolve();
    Promise.all([
      tagPack,
      ...levels.filter((l) => l.status === 'available' && l.load).map((l) => loadLevel(l, uiLang)),
    ])
      .then(([, ...loaded]) => {
        if (!cancelled) setState({ status: 'ready', index: buildIndex(loaded) });
      })
      .catch((e: unknown) => {
        if (!cancelled)
          setState({
            status: 'error',
            message: e instanceof Error ? e.message : 'Failed to load content',
          });
      });
    return () => {
      cancelled = true;
    };
  }, [content, levels, uiLang]);

  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>;
}

export function useContentState(): State {
  return useContext(ContentContext);
}

/** Only call below a `ContentGate` – throws while content is still loading. */
export function useContent(): ContentIndex {
  const state = useContext(ContentContext);
  if (state.status !== 'ready') throw new Error('useContent used before content was ready');
  return state.index;
}
