import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // только юнит-тесты; e2e/*.spec.ts запускает Playwright
    include: ['src/**/*.test.js'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      exclude: ['src/**/*.test.js'],
      thresholds: { lines: 80, branches: 80 },
    },
  },
});
