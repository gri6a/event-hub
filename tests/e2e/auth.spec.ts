import { test, expect } from '@fixtures/test';
import { env } from '../../utils/env';

// These tests exercise authentication itself, so they start from a clean, logged-out session.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('user can log in with valid credentials', async ({ page, loginPage, homePage }) => {
    await loginPage.login(env.user.email, env.user.password);

    await expect(page).toHaveURL('/');
    await expect(homePage.heading).toBeVisible();
    await expect(homePage.nav.loggedInUser(env.user.email)).toBeVisible();
    await expect(homePage.nav.logoutButton).toBeVisible();
  });

  test('user sees an error with invalid credentials', async ({ page, loginPage }) => {
    await loginPage.login(env.user.email, 'definitely-wrong-password');

    await expect(loginPage.errorMessage('Invalid email or password')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('user can log out', async ({ page, loginPage, homePage }) => {
    await loginPage.login(env.user.email, env.user.password);
    await expect(homePage.heading).toBeVisible();

    await homePage.nav.logout();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();

    // Protected pages must no longer be reachable after logout.
    await page.goto('/bookings');
    await expect(page).toHaveURL(/\/login$/);
  });
});
