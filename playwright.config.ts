import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  testIgnore: '**/unit/**',
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' }, testMatch: '**/review.spec.ts' },
  ],
  use: { baseURL: 'http://127.0.0.1:4189', viewport: { width: 390, height: 844 } },
  webServer: {
    command: 'npx --no-install vite --config vite.test.mjs --host 127.0.0.1 --port 4189 --strictPort',
    url: 'http://127.0.0.1:4189/tests/fixture.html',
    reuseExistingServer: !process.env.CI,
  },
});
