import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import en21 from '../src/content/en-a2-1';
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

test.describe('English A2.1 – the course for Persian speakers', () => {
  // English is only offered to Persian speakers (a Persian browser starts in Persian)
  test.use({ locale: 'fa-IR' });

  test('the English home shows A2.1 as available with its activity count', async ({ page }) => {
    await page.goto('/en');
    const card = page.getByTestId('level-en-a2-1');
    await expect(card).toContainText('A2.1');
    await expect(card).toContainText(`${en21.activities.length}`);
  });

  test('Home → A2.1 → unit → a game, all inside /en', async ({ page }) => {
    await page.goto('/en');
    await page.getByTestId('level-en-a2-1').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-a2-1$/);
    const units = page.getByRole('list').getByTestId(/^unit-en-a2-1-/);
    await expect(units).toHaveCount(en21.units.length);
    await page.getByTestId('unit-en-a2-1-trips').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-a2-1\/units\/en-a2-1-trips$/);
    await expect(page.getByRole('heading', { name: 'Trips', level: 1 })).toBeVisible();
    await page.goto(`/en/play/en-a2-1-trips-flash-a?seed=${SEED}`);
    await expect(page.getByRole('heading', { name: 'سفر و مکان‌ها', level: 1 })).toBeVisible();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('card')).toBeVisible();
  });

  for (const path of [
    '/en/levels/en-a2-1',
    '/en/levels/en-a2-1/units/en-a2-1-trips',
    '/en/levels/en-a2-1/units/en-a2-1-manner',
  ]) {
    test(`${path} is accessible`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('main')).toBeVisible();
      await expectNoViolations(page, path);
    });
  }
});
