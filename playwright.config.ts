import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:3000', trace: 'retain-on-failure' },
  webServer: {
    command: 'npx serve -s dist -l 3000',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  // threshold — допуск цвета пикселя (YIQ, по умолчанию 0.2): при 0.2 смена жёлтого
  // баннера #fe0 → #ffb703 не считалась отличием (PR #2), поэтому 0.1
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02, threshold: 0.1 } },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
