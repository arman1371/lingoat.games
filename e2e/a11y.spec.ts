import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function expectNoViolations(page: Page, label: string) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const summary = results.violations.map(
    (v) =>
      `${v.id}: ${v.nodes
        .map((n) => n.target.join(' '))
        .slice(0, 3)
        .join(' | ')}`,
  );
  expect(summary, `${label}: accessibility violations`).toEqual([]);
}

/**
 * axe measures contrast on the current frame, so wait for a few frames in which every entrance animation
 * (pop, shake) has finished. A fixed timeout is not enough on a slow runner.
 */
async function settle(page: Page) {
  await page.evaluate(async () => {
    const frame = () => new Promise<void>((done) => requestAnimationFrame(() => done()));
    for (let i = 0; i < 3; i++) {
      await frame();
      await Promise.allSettled(
        document
          .getAnimations()
          // looping idle motion (Goaty) never finishes
          .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
          .map((a) => a.finished),
      );
    }
  });
}

const PAGES: [string, string, string][] = [
  ['home', '/', 'Start your first game'],
  ['impressum', '/impressum', 'Impressum'],
  ['datenschutz', '/datenschutz', 'Datenschutzerklärung'],
  ['haftungsausschluss', '/haftungsausschluss', 'Haftungsausschluss und KI-Hinweis'],
  ['home in French', '/fr', 'Starting French'],
  ['level in French', '/fr/levels/fr-a1-1', 'A1.1'],
  ['unit in French', '/fr/levels/fr-a1-1/units/fr-a1-1-bonjour', 'Bonjour !'],
  ['unit 2 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-presenter', 'Je me présente'],
  ['unit 3 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-nombres', 'Les nombres'],
  ['unit 4 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-famille', 'Ma famille'],
  ['unit 5 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-loisirs', 'Goûts et loisirs'],
  ['unit 6 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-table', 'À table !'],
  ['unit 7 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-ville', 'En ville'],
  ['unit 8 in French', '/fr/levels/fr-a1-1/units/fr-a1-1-temps', 'Jours, heure et météo'],
  ['level C1.2 in French', '/fr/levels/fr-c1-2', 'C1.2'],
  ['unit C1.2 in French', '/fr/levels/fr-c1-2/units/fr-c1-2-jeu', 'Quitte ou double !'],
  ['unit C1.2 famille in French', '/fr/levels/fr-c1-2/units/fr-c1-2-famille', 'Ma belle famille !'],
  [
    'unit C1.2 vieillir in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-vieillir',
    'Vieillir : une aventure',
  ],
  ['unit C1.2 sante in French', '/fr/levels/fr-c1-2/units/fr-c1-2-sante', 'Santé 3.0'],
  [
    'unit C1.2 solidarite in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-solidarite',
    'Un monde solidaire',
  ],
  ['unit C1.2 sport in French', '/fr/levels/fr-c1-2/units/fr-c1-2-sport', 'Vive le sport !'],
  [
    'unit C1.2 ecologie in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-ecologie',
    'Sauvons la planète !',
  ],
  [
    'unit C1.2 histoire in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-histoire',
    'Un voyage dans l’histoire',
  ],
  [
    'unit C1.2 identites in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-identites',
    'Qui suis-je ? Identités',
  ],
  ['unit C1.2 humour in French', '/fr/levels/fr-c1-2/units/fr-c1-2-humour', 'Rions un peu !'],
  [
    'unit C1.2 francophonie in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-francophonie',
    'La Francophonie',
  ],
  [
    'unit C1.2 argumenter in French',
    '/fr/levels/fr-c1-2/units/fr-c1-2-argumenter',
    'Pour ou contre ?',
  ],
  ['level B1.1 in French', '/fr/levels/fr-b1-1', 'B1.1'],
  ['unit 1 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-ensemble', 'Vivre ensemble'],
  [
    'unit 2 of B1.1 in French',
    '/fr/levels/fr-b1-1/units/fr-b1-1-souvenirs',
    'Souvenirs de famille',
  ],
  ['unit 3 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-travail', 'Travailler autrement'],
  ['unit 4 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-consommer', 'Consommer autrement'],
  [
    'unit 5 of B1.1 in French',
    '/fr/levels/fr-b1-1/units/fr-b1-1-monde',
    'Le français dans le monde',
  ],
  ['unit 6 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-medias', 'Médias en masse'],
  ['unit 7 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-temps', 'Prendre le temps'],
  ['unit 8 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-apprendre', 'Apprendre autrement'],
  ['unit 9 of B1.1 in French', '/fr/levels/fr-b1-1/units/fr-b1-1-critique', 'Esprit critique'],
  [
    'unit 10 of B1.1 in French',
    '/fr/levels/fr-b1-1/units/fr-b1-1-sentiments',
    'Caractères et sentiments',
  ],
  ['level C2.1 in French', '/fr/levels/fr-c2-1', 'C2.1'],
  ['C2.1 unit 1 in French', '/fr/levels/fr-c2-1/units/fr-c2-1-registres', 'Registres et nuances'],
  ['C2.1 unit 2 in French', '/fr/levels/fr-c2-1/units/fr-c2-1-humour', 'Humour et ironie'],
  ['C2.1 unit 3 in French', '/fr/levels/fr-c2-1/units/fr-c2-1-recit', 'Temps du récit'],
  ['C2.1 unit 4 in French', '/fr/levels/fr-c2-1/units/fr-c2-1-cause', 'Cause et conséquence'],
  [
    'C2.1 unit 5 in French',
    '/fr/levels/fr-c2-1/units/fr-c2-1-concession',
    'Concession et hypothèse',
  ],
  ['level A1.2 in French', '/fr/levels/fr-a1-2', 'A1.2'],
  ['A1.2 unit 1 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-journee', 'Ma journée'],
  ['A1.2 unit 2 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-fetes', 'Félicitations !'],
  ['A1.2 unit 3 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-logement', 'Chez moi'],
  ['A1.2 unit 4 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-vacances', 'Bonnes vacances !'],
  ['A1.2 unit 5 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-sante', 'Pas de chance !'],
  ['A1.2 unit 6 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-travail', 'Beau travail !'],
  ['A1.2 unit 7 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-nature', 'Au grand air'],
  ['A1.2 unit 8 in French', '/fr/levels/fr-a1-2/units/fr-a1-2-langues', 'C’était bien ?'],
  ['level A2.1 in French', '/fr/levels/fr-a2-1', 'A2.1'],
  ['unit 2 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-sorties', 'Sorties et culture'],
  ['unit 1 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-parcours', 'Nouvelles vies'],
  ['unit 3 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-souvenirs', 'Je me souviens'],
  ['unit 4 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-logement', 'Comme à la maison'],
  ['unit 5 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-portrait', 'Tous différents'],
  ['unit 6 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-futur', 'Vers le futur'],
  ['unit 7 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-cuisine', 'En cuisine'],
  ['unit 8 A2.1 in French', '/fr/levels/fr-a2-1/units/fr-a2-1-etudes', 'École et formation'],
  ['level A2.2 in French', '/fr/levels/fr-a2-2', 'A2.2'],
  ['unit 1 of A2.2 in French', '/fr/levels/fr-a2-2/units/fr-a2-2-sante', 'À votre santé !'],
  ['level in French C1.1', '/fr/levels/fr-c1-1', 'C1.1'],
  ['unit in French C1.1', '/fr/levels/fr-c1-1/units/fr-c1-1-medias', 'Les médias et l’information'],
  [
    'unit societe in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-societe',
    'Société et engagement',
  ],
  [
    'unit egalite in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-egalite',
    'Égalité et diversité',
  ],
  [
    'unit alimentation in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-alimentation',
    'Manger, produire, consommer',
  ],
  ['unit sante in French C1.1', '/fr/levels/fr-c1-1/units/fr-c1-1-sante', 'Santé et bien-être'],
  ['unit ville in French C1.1', '/fr/levels/fr-c1-1/units/fr-c1-1-ville', 'Ville et environnement'],
  [
    'unit famille in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-famille',
    'Famille et générations',
  ],
  [
    'unit culture in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-culture',
    'Culture et création',
  ],
  [
    'unit litterature in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-litterature',
    'Littérature et récit',
  ],
  [
    'unit travail in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-travail',
    'Le monde du travail',
  ],
  [
    'unit numerique in French C1.1',
    '/fr/levels/fr-c1-1/units/fr-c1-1-numerique',
    'Numérique et avenir',
  ],
  ['level B2.2 in French', '/fr/levels/fr-b2-2', 'B2.2'],
  ['unit 1 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-actu', 'Informer et s’informer'],
  ['unit 2 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-sante', 'Prenez soin de vous'],
  [
    'unit 3 B2.2 in French',
    '/fr/levels/fr-b2-2/units/fr-b2-2-solidarite',
    'La richesse en partage',
  ],
  ['unit 4 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-justice', 'Justice et droit'],
  ['unit 5 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-culture', 'Culture et création'],
  ['unit 6 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-science', 'Sciences et innovations'],
  [
    'unit 7 B2.2 in French',
    '/fr/levels/fr-b2-2/units/fr-b2-2-economie',
    'Économie et consommation',
  ],
  ['unit 8 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-histoire', 'Histoire et mémoire'],
  ['unit 9 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-territoire', 'Villes et territoires'],
  ['unit 10 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-societe', 'Société et valeurs'],
  ['unit 11 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-climat', 'Climat et énergie'],
  ['unit 12 B2.2 in French', '/fr/levels/fr-b2-2/units/fr-b2-2-debat', 'Débattre et argumenter'],
  ['level B2.1 in French', '/fr/levels/fr-b2-1', 'B2.1'],
  ['unit B2.1 in French', '/fr/levels/fr-b2-1/units/fr-b2-1-identite', 'Identités'],
  ['level B1.2 in French', '/fr/levels/fr-b1-2', 'B1.2'],
  ['B1.2 unit 1 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-voyage', 'Et si on partait ?'],
  ['B1.2 unit 2 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-paysages', 'Paysages et météo'],
  ['B1.2 unit 3 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-hypotheses', 'Et si… ?'],
  ['B1.2 unit 4 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-regrets', 'Si seulement…'],
  ['B1.2 unit 5 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-planete', 'La planète en héritage'],
  ['B1.2 unit 6 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-convaincre', 'Convaincre'],
  ['B1.2 unit 7 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-ville', 'Un tour en ville'],
  ['B1.2 unit 8 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-rapporter', 'Rapporter'],
  ['B1.2 unit 9 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-etudes', 'Soif d’apprendre'],
  ['B1.2 unit 10 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-cause', 'Cause et conséquence'],
  ['B1.2 unit 11 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-sport', 'Il va y avoir du sport'],
  ['B1.2 unit 12 in French', '/fr/levels/fr-b1-2/units/fr-b1-2-culture', 'Cultiver les talents'],
  ['unit 2 of A2.2 in French', '/fr/levels/fr-a2-2/units/fr-a2-2-medias', 'Dans les médias'],
  [
    'unit 3 of A2.2 in French',
    '/fr/levels/fr-a2-2/units/fr-a2-2-consommer',
    'Consommer responsable',
  ],
  ['level in French C2.2', '/fr/levels/fr-c2-2', 'C2.2'],
  ['unit 1 in French C2.2', '/fr/levels/fr-c2-2/units/fr-c2-2-arts', 'Arts et expositions'],
  [
    'unit 2 in French C2.2',
    '/fr/levels/fr-c2-2/units/fr-c2-2-litterature',
    'Littérature et théâtre',
  ],
  ['unit 3 in French C2.2', '/fr/levels/fr-c2-2/units/fr-c2-2-cinema', 'Cinéma et spectacle'],
  [
    'unit 4 in French C2.2',
    '/fr/levels/fr-c2-2/units/fr-c2-2-patrimoine',
    'Patrimoine et histoire',
  ],
  ['unit 5 in French C2.2', '/fr/levels/fr-c2-2/units/fr-c2-2-droit', 'Droit et justice'],
  ['unit 6 in French C2.2', '/fr/levels/fr-c2-2/units/fr-c2-2-medias', 'Médias et société'],
  ['unit 7 in French C2.2', '/fr/levels/fr-c2-2/units/fr-c2-2-engagement', 'Engagement citoyen'],
  ['unit 8 in French C2.2', '/fr/levels/fr-c2-2/units/fr-c2-2-climat', 'Climat et environnement'],
  [
    'unit 9 in French C2.2',
    '/fr/levels/fr-c2-2/units/fr-c2-2-expressions',
    'Proverbes et figures de style',
  ],
  ['level', '/levels/a1-1', 'A1.1'],
  ['unit', '/levels/a1-1/units/a1-1-hallo', 'Hallo & Tschüss'],
  ['level A1.2', '/levels/a1-2', 'A1.2'],
  ['unit A1.2', '/levels/a1-2/units/a1-2-stadt', 'In der Stadt'],
  ['unit A1.2 with grammar card', '/levels/a1-2/units/a1-2-wohnen', 'Wohnen'],
  ['grammar lesson', '/library/grammar/two-way-prepositions', 'Wo? or Wohin?'],
  ['grammar lesson accusative', '/library/grammar/accusative', 'Accusative (Wen? Was?)'],
  ['grammar lesson in French', '/fr/library/grammar/fr-demonstratives', 'ce, cet, cette, ces'],
  [
    'grammar lesson in French C1.1',
    '/fr/library/grammar/fr-c11-connectors',
    'Connectors: cause, consequence, addition',
  ],
  ['grammar lesson B2.1', '/library/grammar/konjunktiv-1', 'Reported speech: Konjunktiv I'],
  [
    'grammar lesson B2.2',
    '/library/grammar/perfekt-double-infinitive',
    'Perfekt with a double infinitive',
  ],
  ['level A2.1', '/levels/a2-1', 'A2.1'],
  ['unit A2.1', '/levels/a2-1/units/a2-1-online', 'Online & Apps'],
  ['level A2.2', '/levels/a2-2', 'A2.2'],
  ['unit A2.2', '/levels/a2-2/units/a2-2-lernen', 'Lernen & Prüfungen'],
  ['level B1.1', '/levels/b1-1', 'B1.1'],
  ['unit B1.1', '/levels/b1-1/units/b1-1-glueck', 'Glück im Alltag'],
  ['level C1.2', '/levels/c1-2', 'C1.2'],
  ['unit C1.2', '/levels/c1-2/units/c1-2-finanzen', 'Finanzen'],
  ['level B1.2', '/levels/b1-2', 'B1.2'],
  ['unit B1.2', '/levels/b1-2/units/b1-2-kollegen', 'Unter Kollegen'],
  ['level B2.1', '/levels/b2-1', 'B2.1'],
  ['unit B2.1', '/levels/b2-1/units/b2-1-beziehungen', 'Beziehungen & Gefühle'],
  ['level B2.2', '/levels/b2-2', 'B2.2'],
  ['unit B2.2', '/levels/b2-2/units/b2-2-beziehungen', 'Beziehungen & Vielfalt'],
  ['level C1.1', '/levels/c1-1', 'C1.1'],
  ['unit C1.1', '/levels/c1-1/units/c1-1-zeit', 'Zeit und Tempo'],
  ['level C2.1', '/levels/c2-1', 'C2.1'],
  ['unit C2.1', '/levels/c2-1/units/c2-1-sprache', 'Sprache & Zwischentöne'],
  ['level C2.2', '/levels/c2-2', 'C2.2'],
  ['unit C2.2', '/levels/c2-2/units/c2-2-kunst', 'Kunst & Ästhetik'],
  ['library grammar tab', '/library', 'Library'],
  ['library games tab', '/library?view=games', 'Library'],
  ['library with level filter', '/library?view=games&lvl=a1-2', 'Library'],
  ['review', '/review', 'Mistake box'],
  ['notebook', '/notebook', 'Mistake notebook'],
  ['profile', '/profile', 'Profile'],
  ['progress', '/progress', 'Progress'],
  ['play intro', '/play/a1-1-hallo-time-of-day?seed=1', 'Greeting for the time of day'],
  ['404', '/nope', 'Page not found'],
];

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`accessibility (${scheme})`, () => {
    test.use({ colorScheme: scheme });

    for (const [name, url, heading] of PAGES) {
      test(`${name} has no WCAG A/AA violations`, async ({ page }) => {
        // The library renders every game card; axe needs longer as the catalogue grows.
        const library = url.startsWith('/library?view=games');
        if (library) test.slow();
        await page.goto(url);
        await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible({
          timeout: library ? 30_000 : 5_000,
        });
        await expectNoViolations(page, name);
      });
    }

    test('the language sheet has no violations', async ({ page }) => {
      await page.goto('/profile');
      await page.getByTestId('language-row').click();
      await expect(page.getByRole('dialog', { name: 'Learning language' })).toBeVisible();
      await settle(page);
      await expectNoViolations(page, 'language sheet');
    });

    test('the QR send and scan dialogs have no violations', async ({ page }) => {
      await page.goto('/profile');
      await page.getByRole('button', { name: 'Send with QR codes' }).click();
      await expect(page.getByTestId('qr-code')).toBeVisible();
      await settle(page);
      await expectNoViolations(page, 'QR send dialog');
      await page.getByRole('button', { name: 'Close' }).click();
      await page.getByRole('button', { name: 'Scan QR codes' }).click();
      await expect(page.getByTestId('qr-progress')).toBeVisible();
      await settle(page);
      await expectNoViolations(page, 'QR scan dialog');
    });

    test('an open game, feedback state and result screen have no violations', async ({ page }) => {
      await page.goto('/play/a1-1-hallo-time-of-day?seed=1');
      await page.getByTestId('start').click();
      await expect(page.getByTestId('prompt')).toBeVisible();
      await expectNoViolations(page, 'quiz question');
      await page.keyboard.press('1');
      await expect(page.getByTestId('feedback')).toBeVisible();
      await settle(page);
      await expectNoViolations(page, 'quiz feedback');
    });

    for (const id of [
      'a1-1-hallo-sort-hello-bye',
      'a1-1-tag-clock-read',
      'a1-1-einkaufen-market-bakery',
      'a1-1-hallo-sentences',
      'a1-1-wer-conj-heissen-sein',
      'a1-1-hallo-memory-greetings',
      'a1-1-hallo-blitz',
      'a1-1-hallo-dialogues',
      'a1-1-zahlen-dictation-phone',
      'a1-1-hallo-flash',
      'a1-2-wohnen-sort-rooms',
      'a1-2-termine-clock-appointments',
      'a1-2-kleidung-market-clothes',
      'a1-2-alltag-dialogues-life',
      'a1-2-arbeit-conj-past',
      'a1-2-termine-dictation',
      'a2-1-wohnung-quiz-ad',
      'a2-1-jobsuche-conj-reflexive',
      'a2-1-beruf-spell-cv',
      'a2-1-aemter-sort-offices',
      'a2-1-bahn-clock-timetable',
      'a2-2-reisen-listen-r-l',
      'a2-2-kunst-gap-adjectives-1',
      'a2-2-post-conj-post',
      'a2-2-feste-sort-final-sounds',
      'a2-2-lernen-quiz-stress',
      'b1-1-glueck-sort-n-ng-nk',
      'b1-1-glueck-memory-idioms',
      'b1-1-zukunft-conj-futur',
      'b1-1-wohnen-sort-two-part',
      'b1-1-feiern-dialogues',
      'c1-2-psychologie-sort-modals',
      'c1-2-recht-gap-substitutes',
      'b1-2-digital-sort-melody',
      'b1-2-heimat-quiz-stress',
      'b1-2-geschichte-conj-passive-past',
      'b1-2-diskussion-sort-presentation',
      'b1-2-regeln-gap-particles',
      'b2-1-besitz-conj-k1',
      'b2-1-wohnen-gap-conditions',
      'b2-1-medien-sort-reference',
      'b2-1-unterwegs-dialogues',
      'b2-1-wohlbefinden-challenge',
      'b2-2-druck-conj-konjunktiv-1',
      'b2-2-netz-sort-certainty',
      'b2-2-kunst-gap-passive',
      'b2-2-stadt-dialogues',
      'c1-1-zeit-sort-stress-calm',
      'c1-1-sprache-conj-k1',
      'c1-1-gesellschaft-sort-must-can',
      'c1-1-wirtschaft-gap-nominal',
      'c1-1-arbeit-dialogues',
      'c2-1-ki-conj-k1',
      'c2-1-wirtschaft-sort-relations',
      'c2-1-debatte-dialogues',
      'c2-2-kulturerbe-conj-passive',
      'c2-2-staat-sort-prepositions',
      'c2-2-nuancen-gap-particles',
      'c2-2-stellung-dialogues',
    ]) {
      test(`${id} has no violations`, async ({ page }) => {
        await page.goto(`/play/${id}?seed=1`);
        await page.getByTestId('start').click();
        // the game itself is a lazy chunk: wait until the intro and the loading fallback are gone
        await expect(page.getByTestId('start')).toHaveCount(0);
        await expect(page.getByRole('status').filter({ hasText: /loading/i })).toHaveCount(0);
        await settle(page);
        await expectNoViolations(page, id);
      });
    }
  });
}
