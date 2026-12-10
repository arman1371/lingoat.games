import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// the service worker is the thing under test, so it stays on (unlike images.spec.ts)
test.use({ serviceWorkers: 'allow' });
test.skip(({ browserName }) => browserName !== 'chromium');

test('a visited app keeps working offline', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload(); // now controlled by the service worker
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);

  await context.setOffline(true);
  await page.goto('/');
  // the level pack chunk was precached, not fetched now
  await page.getByTestId('level-a1-1').click();
  await expect(
    page.getByRole('list', { name: 'Units' }).getByRole('listitem').first(),
  ).toBeVisible();
  await page.getByTestId('unit-a1-1-hallo').click();
  await expect(page.getByRole('list', { name: 'Guided path' })).toBeVisible();
});

test('Profile offers an install button when the browser allows it', async ({ page }) => {
  await page.goto('/profile');
  await expect(page.getByRole('button', { name: 'Install app' })).toHaveCount(0);
  await page.evaluate(() => {
    const e = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt: async () => void ((window as unknown as { __prompted: boolean }).__prompted = true),
    });
    window.dispatchEvent(e);
  });
  const button = page.getByRole('button', { name: 'Install app' });
  await expect(button).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
  await button.click();
  expect(await page.evaluate(() => (window as unknown as { __prompted: boolean }).__prompted)).toBe(
    true,
  );
  await expect(button).toHaveCount(0);
});
