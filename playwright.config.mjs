import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

const chromeCandidates =
  process.platform === 'linux'
    ? ['/usr/bin/google-chrome']
    : [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      ];

const executablePath = chromeCandidates.find((candidate) =>
  existsSync(candidate),
);

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:3000',
    browserName: 'chromium',
    launchOptions: {
      ...(executablePath ? { executablePath } : {}),
      args: ['--no-sandbox'],
    },
  },
  webServer: {
    command: 'npm run start',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: true,
    timeout: 120000,
  },
  reporter: 'list',
});
