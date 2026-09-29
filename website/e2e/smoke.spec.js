/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

const {test, expect} = require('@playwright/test');

const PAGES = [
  ['home', '/'],
  ['docs', '/docs/'],
  ['api-reference', '/docs/api-reference/use-fragment/'],
  ['help', '/help/'],
  ['blog', '/blog/'],
];

for (const [name, url] of PAGES) {
  for (const theme of ['light', 'dark']) {
    test(`${name} renders in ${theme} mode`, async ({page}, testInfo) => {
      await page.goto(url);
      await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
      await expect(page.locator('nav.navbar')).toBeVisible();
      await page.screenshot({
        path: testInfo.outputPath(`${name}-${theme}-${testInfo.project.name}.png`),
        fullPage: true,
      });
    });
  }
}

test('typography matches react.dev', async ({page}) => {
  await page.goto('/docs/api-reference/use-fragment/');
  const body = await page.locator('article .markdown p').first().evaluate(el => {
    const cs = getComputedStyle(el);
    return [cs.fontSize, cs.lineHeight];
  });
  expect(body).toEqual(['17px', '30px']);
  const h1 = await page.locator('article h1').first().evaluate(el => {
    const cs = getComputedStyle(el);
    return [cs.fontSize, cs.fontWeight];
  });
  expect(h1).toEqual(['40px', '700']);
});

test('sidebar expands only the path to the current page', async ({page}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'the sidebar is a drawer on small screens');
  await page.goto('/docs/guided-tour/list-data/pagination/');
  const sidebar = page.locator('.theme-doc-sidebar-menu');
  const item = label => sidebar.getByRole('link', {name: label, exact: true});
  await expect(item('Fetching Data')).toHaveAttribute('aria-expanded', 'true');
  await expect(item('Pagination')).toHaveAttribute('aria-expanded', 'true');
  await expect(item('Caching')).toHaveAttribute('aria-expanded', 'false');
  // Clicking a group without a page opens its first page and closes the
  // group we came from.
  await item('Caching').click();
  await expect(page).toHaveURL(/\/reusing-cached-data\/$/);
  await expect(item('Caching')).toHaveAttribute('aria-expanded', 'true');
  await expect(item('Fetching Data')).toHaveAttribute('aria-expanded', 'false');
});
