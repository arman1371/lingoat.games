import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import en11 from '../src/content/en-a1-1';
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

test.describe('English – the course for Persian speakers', () => {
  // the app language decides: English is only offered to Persian speakers (a Persian browser starts in Persian)
  test.use({ locale: 'fa-IR' });

  test('the language sheet offers English, and choosing it opens /en with A1.1 available', async ({
    page,
  }) => {
    await page.goto('/profile');
    await page.getByTestId('language-row').click();
    await page
      .getByRole('dialog')
      .getByRole('radio', { name: /English/ })
      .click({ force: true }); // the input is visually hidden; choosing navigates
    await expect(page).toHaveURL(/\/en\/?$/);
    const card = page.getByTestId('level-en-a1-1');
    await expect(card).toContainText('A1.1');
    await expect(card).toContainText(`${en11.activities.length}`);
    // the German levels are not part of the English home
    await expect(page.getByTestId('level-a1-1')).toHaveCount(0);
  });

  test('Home → A1.1 → unit → a game, all inside /en, with Persian explanations', async ({
    page,
  }) => {
    await page.goto('/en');
    await page.getByTestId('level-en-a1-1').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-a1-1$/);
    const units = page.getByRole('list').getByTestId(/^unit-en-a1-1-/);
    await expect(units).toHaveCount(en11.units.length);
    await page.getByTestId('unit-en-a1-1-hello').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-a1-1\/units\/en-a1-1-hello$/);
    await expect(page.getByRole('heading', { name: 'Hello!', level: 1 })).toBeVisible();
    await page.goto(`/en/play/en-a1-1-hello-flash-a?seed=${SEED}`);
    await expect(page.getByRole('heading', { name: 'کارت‌های سلام', level: 1 })).toBeVisible();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('card')).toBeVisible();
  });

  for (const path of [
    '/en',
    '/en/levels/en-a1-1',
    '/en/levels/en-a1-1/units/en-a1-1-hello',
    '/en/levels/en-a1-1/units/en-a1-1-time',
  ]) {
    test(`${path} is accessible`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('main')).toBeVisible();
      await expectNoViolations(page, path);
    });
  }
});

test.describe('English – not offered to everyone', () => {
  test('with the English app English is not in the sheet and /en leads back to German', async ({
    page,
  }) => {
    await page.goto('/profile');
    await page.getByTestId('language-row').click();
    const sheet = page.getByRole('dialog');
    await expect(sheet.getByRole('radio', { name: /German/ })).toBeVisible();
    await expect(sheet.getByRole('radio', { name: /French/ })).toBeVisible();
    await expect(sheet.getByRole('radio', { name: /English/ })).toHaveCount(0);

    await page.goto('/en');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId('level-a1-1')).toBeVisible();
  });
});
