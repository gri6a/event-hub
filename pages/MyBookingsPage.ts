import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyBookingsPage extends BasePage {
  readonly heading: Locator;
  readonly bookingCards: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'My Bookings', level: 1 });
    this.bookingCards = page.getByTestId('booking-card');
  }

  async goto(): Promise<void> {
    await this.page.goto('/bookings');
  }

  bookingCard(bookingRef: string): Locator {
    return this.bookingCards.filter({ hasText: bookingRef });
  }
}
