import { test, expect } from '@fixtures/test';

test.describe('Home page', () => {
  test('has title', async ({ homePage, page }) => {
    await homePage.goto();
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('get started link navigates to installation', async ({ homePage, page }) => {
    await homePage.goto();
    await homePage.getStartedLink.click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });
});
