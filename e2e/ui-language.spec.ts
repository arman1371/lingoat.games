import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function expectNoViolations(page: Page, label: string) {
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
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`);
  expect(summary, `${label}: accessibility violations`).toEqual([]);
}

test('English is the default and switching to Persian flips the app to RTL', async ({ page }) => {
  await page.goto('/settings');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(html).toHaveAttribute('dir', 'ltr');

  await page.getByText('فارسی', { exact: true }).click();
  await expect(html).toHaveAttribute('lang', 'fa');
  await expect(html).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { name: 'تنظیمات' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'پروفایل' }).first()).toBeVisible();

  // the choice survives a reload, and the German content keeps its own direction
  await page.reload();
  await expect(html).toHaveAttribute('dir', 'rtl');
  await page.goto('/');
  await expect(html).toHaveAttribute('dir', 'rtl');

  await page.goto('/settings');
  await page.getByText('English', { exact: true }).click();
  await expect(html).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
});

test('a Persian browser starts in Persian', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'fa-IR' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await context.close();
});

test.describe('in Persian', () => {
  test.use({ locale: 'fa-IR' });

  for (const [label, path] of [
    ['home', '/'],
    ['settings', '/settings'],
    ['library', '/library'],
    ['credits', '/credits'],
    ['level', '/levels/a1-2'],
  ] as const) {
    test(`${label} has no accessibility violations and fits the screen`, async ({ page }) => {
      await page.goto(path);
      await page.getByRole('heading', { level: 1 }).waitFor();
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      await expectNoViolations(page, `${label} (fa)`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, 'no horizontal scroll').toBeLessThanOrEqual(0);
    });
  }
});

test.describe('the German course in Persian', () => {
  test.use({ locale: 'fa-IR' });

  test('explains the units in Persian and switches back to English', async ({ page }) => {
    await page.goto('/levels/a1-1/units/a1-1-hallo');
    await expect(page.getByText('سلام و خداحافظی کردن').first()).toBeVisible();
    await expect(page.getByText('Greet people and say goodbye')).toHaveCount(0);

    await page.goto('/settings');
    await page.getByText('English', { exact: true }).click();
    await page.goto('/levels/a1-1/units/a1-1-hallo');
    await expect(page.getByText('Greet people and say goodbye').first()).toBeVisible();
  });
});

test.describe('the later German levels in Persian', () => {
  test.use({ locale: 'fa-IR' });

  test('explains a C1.1 unit and a B2.1 grammar lesson in Persian', async ({ page }) => {
    await page.goto('/levels/c1-1/units/c1-1-zeit');
    await expect(page.getByText('Time pressure, slowing down')).toHaveCount(0);
    await expect(page.getByText('فشار زمان', { exact: false }).first()).toBeVisible();

    await page.goto('/library/grammar/konjunktiv-1');
    await expect(page.getByText('برای نقل گفتهٔ دیگران').first()).toBeVisible();
    await expect(page.getByText('To report what someone else said')).toHaveCount(0);
  });
});

test.describe('the French course in Persian', () => {
  test.use({ locale: 'fa-IR' });

  test('explains French units and grammar lessons in Persian and switches back to English', async ({
    page,
  }) => {
    await page.goto('/fr');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByText('اولین قدم‌ها: سلام و احوال‌پرسی').first()).toBeVisible();
    await expect(page.getByText('First steps: greetings')).toHaveCount(0);

    await page.goto('/fr/levels/fr-a1-1/units/fr-a1-1-bonjour');
    await expect(page.getByText('Greet people and say goodbye')).toHaveCount(0);

    await page.goto('/fr/library/grammar/fr-etre-avoir');
    await expect(page.getByText('Two verbs you need in almost every sentence')).toHaveCount(0);
    await expectNoViolations(page, 'french grammar (fa)');

    await page.goto('/fr/settings');
    await page.getByText('English', { exact: true }).click();
    await page.goto('/fr/levels/fr-a1-1/units/fr-a1-1-bonjour');
    await expect(page.getByText('Greet people and say goodbye').first()).toBeVisible();
  });
});

test('every bundled font ships its licence text', async ({ request }) => {
  for (const name of ['fredoka', 'plus-jakarta-sans', 'vazirmatn']) {
    const res = await request.get(`/licenses/fonts/${name}.txt`);
    expect(res.ok(), name).toBe(true);
    expect(await res.text()).toContain('SIL OPEN FONT LICENSE Version 1.1');
  }
});
