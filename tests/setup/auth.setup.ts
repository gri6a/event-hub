import { test as setup, expect } from '@fixtures/test';
import { env } from '../../utils/env';

export const AUTH_FILE = 'playwright/.auth/user.json';

setup('authenticate', async ({ page, loginPage, homePage }) => {
  await loginPage.goto();
  await loginPage.login(env.user.email, env.user.password);

  await expect(homePage.heading).toBeVisible();
  await page.context().storageState({ path: AUTH_FILE });
});
