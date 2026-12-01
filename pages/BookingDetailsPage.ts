import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class BookingDetailsPage extends BasePage {
  readonly eventHeading: Locator;
  readonly checkRefundButton: Locator;
  readonly refundLoading: Locator;
  readonly refundResult: Locator;

  constructor(page: Page) {
    super(page);
    this.eventHeading = page.getByRole('heading', { level: 1 });
    this.checkRefundButton = page.getByRole('button', { name: 'Check eligibility for refund?' });
    this.refundLoading = page.getByText('Checking your refund eligibility…');
    this.refundResult = page.getByTestId('refund-result');
  }

  async goto(bookingId: number): Promise<void> {
    await this.page.goto(`/bookings/${bookingId}`);
  }

  async checkRefundEligibility(): Promise<void> {
    await this.checkRefundButton.click();
  }
}
