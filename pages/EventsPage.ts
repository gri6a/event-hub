import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class EventsPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly eventCards: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Upcoming Events' });
    this.searchInput = page.getByPlaceholder('Search events, venues…');
    this.eventCards = page.getByTestId('event-card');
  }

  async goto(): Promise<void> {
    await this.page.goto('/events');
  }

  eventCard(title: string): Locator {
    return this.eventCards.filter({ has: this.page.getByRole('heading', { name: title }) });
  }

  async openBooking(title: string): Promise<void> {
    await this.eventCard(title).getByTestId('book-now-btn').click();
  }
}
