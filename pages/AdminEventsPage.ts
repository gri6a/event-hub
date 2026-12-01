import { type Locator, type Page, type Response } from '@playwright/test';
import { BasePage } from './BasePage';
import type { EventData } from '../utils/testData';

export class AdminEventsPage extends BasePage {
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly categorySelect: Locator;
  readonly cityInput: Locator;
  readonly venueInput: Locator;
  readonly dateTimeInput: Locator;
  readonly priceInput: Locator;
  readonly totalSeatsInput: Locator;
  readonly addEventButton: Locator;
  readonly eventCreatedToast: Locator;
  readonly eventRows: Locator;

  constructor(page: Page) {
    super(page);
    this.titleInput = page.getByLabel('Title*');
    this.descriptionInput = page.getByPlaceholder('Describe the event…');
    this.categorySelect = page.getByLabel('Category*');
    this.cityInput = page.getByLabel('City*');
    this.venueInput = page.getByLabel('Venue*');
    this.dateTimeInput = page.getByLabel('Event Date & Time*');
    this.priceInput = page.getByLabel('Price ($)*');
    this.totalSeatsInput = page.getByLabel('Total Seats*');
    this.addEventButton = page.getByRole('button', { name: '+ Add Event' });
    this.eventCreatedToast = page.getByText('Event created!');
    this.eventRows = page.getByTestId('event-table-row');
  }

  async goto(): Promise<void> {
    await this.page.goto('/admin/events');
  }

  async fillEventForm(event: EventData): Promise<void> {
    await this.titleInput.fill(event.title);
    await this.descriptionInput.fill(event.description);
    await this.categorySelect.selectOption(event.category);
    await this.cityInput.fill(event.city);
    await this.venueInput.fill(event.venue);
    await this.dateTimeInput.fill(event.dateTime);
    await this.priceInput.fill(String(event.price));
    await this.totalSeatsInput.fill(String(event.totalSeats));
  }

  /** Submits the form and returns the id of the created event (used for cleanup). */
  async createEvent(event: EventData): Promise<number> {
    await this.fillEventForm(event);
    const responsePromise = this.page.waitForResponse(
      (res: Response) => res.url().endsWith('/api/events') && res.request().method() === 'POST',
    );
    await this.addEventButton.click();
    const response = await responsePromise;
    const { data } = await response.json();
    return data.id;
  }

  eventRow(title: string): Locator {
    return this.eventRows.filter({ hasText: title });
  }
}
