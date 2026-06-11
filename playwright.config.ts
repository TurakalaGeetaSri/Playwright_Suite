import { defineConfig, devices } from '@playwright/test';
import { spawnSync } from 'child_process';

function isBrowserAvailable(browser: 'chromium' | 'firefox' | 'webkit', launchOptions = ''): boolean {
  const script = `
    const { ${browser} } = require('playwright');
    ${browser}.launch({ headless: true${launchOptions ? `, ${launchOptions}` : ''} })
      .then(browser => browser.close())
      .then(() => process.exit(0))
      .catch(() => process.exit(1));
  `;

  const result = spawnSync(process.execPath, ['-e', script], {
    stdio: 'ignore',
  });

  return result.status === 0;
}

function getBrowserProject() {
  if (isBrowserAvailable('chromium')) {
    return {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    };
  }

  if (isBrowserAvailable('chromium', "channel: 'msedge'")) {
    console.log('Chromium unavailable, using Microsoft Edge instead.');
    return {
      name: 'edge',
      use: { channel: 'msedge', ...devices['Desktop Chrome'] },
    };
  }

  if (isBrowserAvailable('firefox')) {
    console.log('Chromium and Edge unavailable, using Firefox fallback.');
    return {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    };
  }

  if (isBrowserAvailable('webkit')) {
    console.log('Chromium, Edge, and Firefox unavailable, using WebKit fallback.');
    return {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    };
  }

  throw new Error(
    'No supported browser was found. Install Chromium, Microsoft Edge, Firefox, or WebKit.'
  );
}

const project = getBrowserProject();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]],
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10_000,
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry',
  },
  projects: [project],
});
