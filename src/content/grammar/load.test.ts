import { afterEach, describe, expect, it } from 'vitest';
import { useSettingsStore } from '@/store/settingsStore';
import { loadGrammar } from './load';

describe('loadGrammar', () => {
  afterEach(() => useSettingsStore.setState({ uiLang: 'en' }));

  it('serves English lessons by default', async () => {
    useSettingsStore.setState({ uiLang: 'en' });
    const g = await loadGrammar();
    expect(g.grammarTopic('word-order')?.title).toBe('Verb in position 2');
  });

  it('serves the Persian overlay when the app language is Persian', async () => {
    useSettingsStore.setState({ uiLang: 'fa' });
    const g = await loadGrammar();
    const topic = g.grammarTopic('word-order');
    expect(topic?.title).toBe('فعل در جایگاه دوم');
    // German text and ids stay untouched
    expect(topic?.id).toBe('word-order');
    expect(g.topicsOfUnit('a1-1-hallo')[0]?.topic.id).toBe('word-order');
  });
});
