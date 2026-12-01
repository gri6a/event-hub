import { type Locator, type Page } from '@playwright/test';

export class NavBar {
  readonly root: Locator;
  readonly logoutButton: Locator;
  readonly eventsLink: Locator;
  readonly myBookingsLink: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('navigation').first();
    this.logoutButton = this.root.getByRole('button', { name: 'Logout' });
    this.eventsLink = this.root.getByRole('link', { name: 'Events', exact: true });
    this.myBookingsLink = this.root.getByRole('link', { name: 'My Bookings' });
  }

  loggedInUser(email: string): Locator {
    return this.root.getByText(email, { exact: true });
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
