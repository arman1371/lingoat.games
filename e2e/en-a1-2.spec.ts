import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import en12 from '../src/content/en-a1-2';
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

test.describe('English A1.2 – the course for Persian speakers', () => {
  // English is only offered with the Persian app (a Persian browser starts in Persian)
  test.use({ locale: 'fa-IR' });

  test('Home shows A1.2 as available and opens its units and a game', async ({ page }) => {
    await page.goto('/en');
    const card = page.getByTestId('level-en-a1-2');
    await expect(card).toContainText('A1.2');
    await expect(card).toContainText(`${en12.activities.length}`);
    await card.click();
    await expect(page).toHaveURL(/\/en\/levels\/en-a1-2$/);
    const units = page.getByRole('list').getByTestId(/^unit-en-a1-2-/);
    await expect(units).toHaveCount(en12.units.length);
    await page.getByTestId('unit-en-a1-2-routine').click();
    await expect(page).toHaveURL(/\/en\/levels\/en-a1-2\/units\/en-a1-2-routine$/);
    await expect(page.getByRole('heading', { name: 'Daily routine', level: 1 })).toBeVisible();
    await page.goto(`/en/play/en-a1-2-routine-flash-a?seed=${SEED}`);
    await expect(page.getByRole('heading', { name: 'کارهای روزانه', level: 1 })).toBeVisible();
    await page.getByTestId('start').click();
    await expect(page.getByTestId('card')).toBeVisible();
  });

  for (const path of ['/en/levels/en-a1-2', '/en/levels/en-a1-2/units/en-a1-2-routine']) {
    test(`${path} is accessible`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('main')).toBeVisible();
      await expectNoViolations(page, path);
    });
  }
});
