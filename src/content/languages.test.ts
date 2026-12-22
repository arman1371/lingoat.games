import {
  availableLanguages,
  DEFAULT_LANGUAGE,
  getLanguage,
  isLanguageId,
  LANGUAGE_IDS,
  languageOfPath,
  pathInLanguage,
  stripLanguagePrefix,
} from './languages';
import { levelsOf, LEVELS } from './levels';

describe('languages', () => {
  it('has German as the default, without a route prefix', () => {
    expect(DEFAULT_LANGUAGE).toBe('de');
    expect(getLanguage('de').routePrefix).toBe('');
    expect(getLanguage('fr')).toMatchObject({ routePrefix: '/fr', bcp47: 'fr-FR' });
  });

  it('recognises language ids', () => {
    expect(LANGUAGE_IDS.every(isLanguageId)).toBe(true);
    expect(isLanguageId('es')).toBe(false);
    expect(isLanguageId(undefined)).toBe(false);
  });

  it.each([
    ['/', 'de'],
    ['/library', 'de'],
    ['/fr', 'fr'],
    ['/fr/', 'fr'],
    ['/fr/levels/fr-a1-1', 'fr'],
    ['/french', 'de'],
    ['/play/a1-1-x', 'de'],
  ])('puts %s in language %s', (path, language) => {
    expect(languageOfPath(path)).toBe(language);
  });

  it('adds and removes the route prefix', () => {
    expect(pathInLanguage('de', '/library')).toBe('/library');
    expect(pathInLanguage('fr', '/library')).toBe('/fr/library');
    expect(pathInLanguage('fr', '/')).toBe('/fr');
    expect(stripLanguagePrefix('/fr/library?x=1')).toBe('/library?x=1');
    expect(stripLanguagePrefix('/fr')).toBe('/');
    expect(stripLanguagePrefix('/library')).toBe('/library');
  });

  it('assigns every level to a language and prefixes non-default level ids', () => {
    for (const level of LEVELS) {
      expect(LANGUAGE_IDS).toContain(level.language);
      if (level.language !== DEFAULT_LANGUAGE) {
        expect(level.id.startsWith(`${level.language}-`)).toBe(true);
      }
    }
    expect(levelsOf('de')).toHaveLength(12);
    expect(levelsOf()).toBe(levelsOf('de'));
  });
});

describe('English (for Persian speakers)', () => {
  it('lives under /en and has Persian-speaking learners as its audience', () => {
    expect(getLanguage('en')).toMatchObject({
      routePrefix: '/en',
      bcp47: 'en-GB',
      uiLangs: ['fa'],
    });
    expect(languageOfPath('/en/library')).toBe('en');
    expect(pathInLanguage('en', '/library')).toBe('/en/library');
    expect(languageOfPath('/english')).toBe('de');
  });

  it('is offered with the Persian app only, and never in the language of the app itself', () => {
    expect(availableLanguages('fa')).toEqual(['de', 'fr', 'en']);
    expect(availableLanguages('en')).toEqual(['de', 'fr']);
  });

  it('has A1, A2, B1, B2, C1 and C2 in the catalogue, all twelve playable', () => {
    expect(levelsOf('en').map((l) => [l.id, l.status])).toEqual([
      ['en-a1-1', 'available'],
      ['en-a1-2', 'available'],
      ['en-a2-1', 'available'],
      ['en-a2-2', 'available'],
      ['en-b1-1', 'available'],
      ['en-b1-2', 'available'],
      ['en-b2-1', 'available'],
      ['en-b2-2', 'available'],
      ['en-c1-1', 'available'],
      ['en-c1-2', 'available'],
      ['en-c2-1', 'available'],
      ['en-c2-2', 'available'],
    ]);
  });
});
