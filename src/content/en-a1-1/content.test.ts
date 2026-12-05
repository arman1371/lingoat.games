import { getItems } from '@/content/items';
import { TAGS } from '@/content/tags';
import { describeLevelContent } from '@/test/contentSuite';
import content from './index';

describeLevelContent('English A1.1', content, 'en-a1-1');

describe('English A1.1 specifics', () => {
  it('uses ascii ids, so punctuation never ends up in a URL', () => {
    const ids = [...content.vocab.map((v) => v.id), ...content.activities.map((a) => a.id)];
    expect(ids.filter((id) => !/^[a-z0-9-]+$/.test(id))).toEqual([]);
  });

  it('never borrows a German or French grammar point: its lesson would explain the wrong language', () => {
    for (const a of content.activities) {
      const foreign = a.tags.filter((t) => TAGS[t].group === 'grammar' && !t.startsWith('en-'));
      expect(foreign, a.id).toEqual([]);
      for (const item of getItems(a) as { id: string; lesson?: string }[]) {
        if (item.lesson) expect(item.lesson.startsWith('en-'), `${a.id}/${item.id}`).toBe(true);
      }
    }
  });

  it('writes English words without a German article field', () => {
    expect(content.vocab.filter((v) => v.article)).toEqual([]);
  });

  it('explains every word in Persian: the course is for Persian speakers', () => {
    const persian = /[؀-ۿ]/;
    expect(content.vocab.filter((v) => !persian.test(v.en)).map((v) => v.de)).toEqual([]);
    for (const u of content.units) expect(u.subtitle, u.id).toMatch(persian);
  });
});
