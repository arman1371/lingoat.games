import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import enC12 from '../src/content/en-c1-2';
import { captureSpeech, SEED } from './helpers';

async function expectNoViolations(page: Page, label: string) {
  // a few frames; not `animation.finished`, because the current unit node pulses forever
  await page.evaluate(async () => {
    const frame = () => new Promise<void>((done) => requestAnimationFrame(() => done()));
    for (let i = 0; i < 3; i++) {
      await frame();
    }
  });
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`);
  expect(summary, `${label}: accessibility violations`).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await captureSpeech(page);
});

test.describe('English C1.2 – the course for Persian speakers', () => {
  // the app language decides: English is only offered to Persian speakers (a Persian browser starts in Persian)
  test.use({ locale: 'fa-IR' });

  test('the language sheet offers English, and choosing it opens /en with C1.2 available', async ({
    page,
  }) => {
    await page.goto('/profile');
    await page.getByTestId('language-row').click();
    await page
      .getByRole('dialog')
      .getByRole('radio', { name: /English/ })
      .click({ force: true }); // the input is visually hidden; choosing navigates
    await expect(page).toHaveURL(/\/en\/?$/);
    const card = page.getByTestId('level-en-c1-2');
    await expect(card).toContainText('C1.2');
    await expect(card).toContainText(`${enC12.activities.length}`);
    // the German levels are not part of the English home
    await expect(page.getByTestId('level-a1-1')).toHaveCount(0);
  });

  test('Home → C1.2 → unit → a game, all inside /en, with Persian explanations', async ({
    page,
  }) => {
    await page.goto('/en');
    await page.getByTestId('level-en-c1-2').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-c1-2$/);
    const units = page.getByRole('list').getByTestId(/^unit-en-c1-2-/);
    await expect(units).toHaveCount(enC12.units.length);
    await page.getByTestId('unit-en-c1-2-cohesion').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-c1-2\/units\/en-c1-2-cohesion$/);
    await expect(page.getByRole('heading', { name: 'Flow & Cohesion', level: 1 })).toBeVisible();
    await page.goto(`/en/play/en-c1-2-cohesion-flash-a?seed=${SEED}`);
    await expect(
      page.getByRole('heading', { name: 'انسجام و پژوهش دانشگاهی', level: 1 }),
    ).toBeVisible();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('card')).toBeVisible();
  });

  for (const path of [
    '/en',
    '/en/levels/en-c1-2',
    '/en/levels/en-c1-2/units/en-c1-2-cohesion',
    '/en/levels/en-c1-2/units/en-c1-2-inversion',
  ]) {
    test(`${path} is accessible`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('main')).toBeVisible();
      await expectNoViolations(page, path);
    });
  }
});
