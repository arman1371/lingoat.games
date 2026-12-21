import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import enB22 from '../src/content/en-b2-2';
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

test.describe('English B2.2 – the course for Persian speakers', () => {
  // the app language decides: English is only offered to Persian speakers (a Persian browser starts in Persian)
  test.use({ locale: 'fa-IR' });

  test('the language sheet offers English, and choosing it opens /en with B2.2 available', async ({
    page,
  }) => {
    await page.goto('/profile');
    await page.getByTestId('language-row').click();
    await page
      .getByRole('dialog')
      .getByRole('radio', { name: /English/ })
      .click({ force: true }); // the input is visually hidden; choosing navigates
    await expect(page).toHaveURL(/\/en\/?$/);
    const card = page.getByTestId('level-en-b2-2');
    await expect(card).toContainText('B2.2');
    await expect(card).toContainText(`${enB22.activities.length}`);
    // the German levels are not part of the English home
    await expect(page.getByTestId('level-a1-1')).toHaveCount(0);
  });

  test('Home → B2.2 → unit → a game, all inside /en, with Persian explanations', async ({
    page,
  }) => {
    await page.goto('/en');
    await page.getByTestId('level-en-b2-2').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-b2-2$/);
    const units = page.getByRole('list').getByTestId(/^unit-en-b2-2-/);
    await expect(units).toHaveCount(enB22.units.length);
    await page.getByTestId('unit-en-b2-2-inversion').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-b2-2\/units\/en-b2-2-inversion$/);
    await expect(page.getByRole('heading', { name: 'Never have I …', level: 1 })).toBeVisible();
    await page.goto(`/en/play/en-b2-2-inversion-flash-a?seed=${SEED}`);
    await expect(page.getByRole('heading', { name: 'نادر و خارق‌العاده', level: 1 })).toBeVisible();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('card')).toBeVisible();
  });

  for (const path of [
    '/en',
    '/en/levels/en-b2-2',
    '/en/levels/en-b2-2/units/en-b2-2-inversion',
    '/en/levels/en-b2-2/units/en-b2-2-emphasis',
  ]) {
    test(`${path} is accessible`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('main')).toBeVisible();
      await expectNoViolations(page, path);
    });
  }
});
