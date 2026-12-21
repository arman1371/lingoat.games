import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import enC11 from '../src/content/en-c1-1';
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

test.describe('English C1.1 – the course for Persian speakers', () => {
  // the app language decides: English is only offered to Persian speakers (a Persian browser starts in Persian)
  test.use({ locale: 'fa-IR' });

  test('the language sheet offers English, and choosing it opens /en with C1.1 available', async ({
    page,
  }) => {
    await page.goto('/profile');
    await page.getByTestId('language-row').click();
    await page
      .getByRole('dialog')
      .getByRole('radio', { name: /English/ })
      .click({ force: true }); // the input is visually hidden; choosing navigates
    await expect(page).toHaveURL(/\/en\/?$/);
    const card = page.getByTestId('level-en-c1-1');
    await expect(card).toContainText('C1.1');
    await expect(card).toContainText(`${enC11.activities.length}`);
    // the German levels are not part of the English home
    await expect(page.getByTestId('level-a1-1')).toHaveCount(0);
  });

  test('Home → C1.1 → unit → a game, all inside /en, with Persian explanations', async ({
    page,
  }) => {
    await page.goto('/en');
    await page.getByTestId('level-en-c1-1').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-c1-1$/);
    const units = page.getByRole('list').getByTestId(/^unit-en-c1-1-/);
    await expect(units).toHaveCount(enC11.units.length);
    await page.getByTestId('unit-en-c1-1-tenses').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-c1-1\/units\/en-c1-1-tenses$/);
    await expect(
      page.getByRole('heading', { name: 'Subtle Time & Aspect', level: 1 }),
    ).toBeVisible();
    await page.goto(`/en/play/en-c1-1-tenses-flash-a?seed=${SEED}`);
    await expect(
      page.getByRole('heading', { name: 'تغییر و تاریخ معاصر', level: 1 }),
    ).toBeVisible();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('card')).toBeVisible();
  });

  for (const path of [
    '/en',
    '/en/levels/en-c1-1',
    '/en/levels/en-c1-1/units/en-c1-1-tenses',
    '/en/levels/en-c1-1/units/en-c1-1-modals',
  ]) {
    test(`${path} is accessible`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('main')).toBeVisible();
      await expectNoViolations(page, path);
    });
  }
});
