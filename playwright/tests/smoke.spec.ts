import { test, expect } from '@playwright/test';

const pages = ['/', '/products', '/solutions', '/about', '/resources', '/support', '/contact'];

test.describe('smoke navigation', () => {
  for (const path of pages) {
    test(`loads ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(/Nextrillion/);
    });
  }
});
