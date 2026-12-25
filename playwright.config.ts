import { defineConfig, devices } from '@playwright/test';

// In the sandbox Playwright's bundled browser revision may not match the pre-installed one.
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;
// The fake camera lets the QR scanner open without a device or a permission prompt.
const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'];
const launchOptions = executablePath
  ? { executablePath, args: ['--no-sandbox', ...args] }
  : { args };

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 3 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4173', trace: 'on-first-retry', launchOptions },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], launchOptions } },
    { name: 'mobile', use: { ...devices['Pixel 7'], launchOptions } },
  ],
  webServer: {
    // CI builds before the tests (each shard builds its own copy).
    command: process.env.CI ? 'npm run preview' : 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    // Cloudflare's always-passing Turnstile test key makes the "Report a problem" button appear in the build
    env: {
      VITE_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
      // fake operator for the Impressum pages
      VITE_OPERATOR_NAME: 'Erika Mustermann',
      VITE_OPERATOR_STREET: 'Musterstr. 1',
      VITE_OPERATOR_CITY: '12345 Musterstadt',
      VITE_OPERATOR_EMAIL: 'legal@example.test',
      VITE_OPERATOR_CONTACT_URL: 'https://contact.example.test/erika/',
    },
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
