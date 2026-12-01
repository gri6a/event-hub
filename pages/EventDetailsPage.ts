import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { CustomerData } from '../utils/testData';

export class EventDetailsPage extends BasePage {
  readonly heading: Locator;
  readonly increaseTicketsButton: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly confirmBookingButton: Locator;
  readonly bookingConfirmedHeading: Locator;
  /** Confirmation panel shown after a successful booking (ref, customer, tickets, total). */
  readonly confirmationPanel: Locator;
  readonly bookingRefLabel: Locator;
  readonly viewMyBookingsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.increaseTicketsButton = page.getByRole('button', { name: '+', exact: true });
    this.fullNameInput = page.getByLabel('Full Name*');
    this.emailInput = page.getByLabel('Email*');
    this.phoneInput = page.getByLabel('Phone Number*');
    this.confirmBookingButton = page.getByRole('button', { name: 'Confirm Booking' });
    this.bookingConfirmedHeading = page.getByRole('heading', { name: /Booking Confirmed/ });
    // Innermost <div> that wraps the confirmation heading.
    this.confirmationPanel = page.locator('div').filter({ has: this.bookingConfirmedHeading }).last();
    this.bookingRefLabel = this.confirmationPanel.locator('.booking-ref');
    this.viewMyBookingsLink = page.getByRole('link', { name: 'View My Bookings' });
  }

  async selectTickets(quantity: number): Promise<void> {
    for (let i = 1; i < quantity; i++) {
      await this.increaseTicketsButton.click();
    }
  }

  async book(customer: CustomerData, quantity = 1): Promise<void> {
    await this.selectTickets(quantity);
    await this.fullNameInput.fill(customer.name);
    await this.emailInput.fill(customer.email);
    await this.phoneInput.fill(customer.phone);
    await this.confirmBookingButton.click();
  }

  /** Booking reference shown in the confirmation panel, e.g. "P-WGPVCB". */
  async bookingRef(): Promise<string> {
    return (await this.bookingRefLabel.innerText()).trim();
  }
}
