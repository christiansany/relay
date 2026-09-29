/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Visual smoke tests for the website. Run against a built site:
//   yarn build && yarn serve --port 3000 & yarn test:e2e
// Requires: yarn add -D @playwright/test && npx playwright install chromium
const {defineConfig, devices} = require('@playwright/test');

module.exports = defineConfig({
  testDir: __dirname,
  timeout: 60000,
  use: {
    baseURL: process.env.SITE_URL || 'http://localhost:3000',
    screenshot: 'only-on-failure',
  },
  projects: [
    {name: 'mobile', use: {...devices['iPhone 13']}},
    {name: 'tablet', use: {viewport: {width: 768, height: 1024}}},
    {name: 'desktop', use: {viewport: {width: 1600, height: 1000}}},
  ],
});
