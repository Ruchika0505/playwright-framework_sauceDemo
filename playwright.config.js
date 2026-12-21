// Load values from the .env file into process.env
require('dotenv').config();

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Folder where test files live
  testDir: './tests',

  // Maximum time one test can run (30 seconds)
  timeout: 30 * 1000,

  // Run tests in parallel
  fullyParallel: true,

  // Fail if a test.only() was left in the code (CI only)
  forbidOnly: !!process.env.CI,

  // Retry failing tests twice on CI, zero times locally
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 1 : undefined,

  // HTML report in playwright-report/, plus a list in the terminal
  reporter: [['html', { open: 'never' }], ['list']],

  // Shared settings for every test
  use: {
    // Lets tests use relative paths like page.goto('/')
    baseURL: process.env.BASE_URL,

    // SauceDemo marks elements with data-test, not data-testid
    testIdAttribute: 'data-test',

    // Run without a visible browser window (override with --headed)
    headless: true,

    // Screenshot only when a test fails
    screenshot: 'only-on-failure',

    // Keep the video only when a test fails
    video: 'retain-on-failure',

    // Record a trace on the first retry of a failed test
    trace: 'on-first-retry',
  },

  // Browsers to run tests on
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
