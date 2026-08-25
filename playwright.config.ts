import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Folder where Playwright looks for test files
  testDir: './tests',

  // Maximum time allowed for each test
  timeout: 30 * 1000,

  // Expect timeout
  expect: {
    timeout: 5000,
  },

  // HTML Reporter
  reporter: 'html',

  // Shared settings
  use: {
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },
});