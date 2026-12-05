import { useEffect, useState } from 'react';
import { loadGrammar, type GrammarModule } from '@/content/grammar/load';
import { currentUiLang } from '@/i18n';

const loaded = new Map<string, GrammarModule>();

/** The grammar lessons once their chunk has loaded (`undefined` until then). */
export function useGrammar(): GrammarModule | undefined {
  const lang = currentUiLang();
  const [grammar, setGrammar] = useState(loaded.get(lang));
  useEffect(() => {
    if (loaded.has(lang)) return;
    let live = true;
    void loadGrammar().then((m) => {
      loaded.set(lang, m);
      if (live) setGrammar(m);
    });
    return () => {
      live = false;
    };
  }, [lang]);
  return grammar;
}
