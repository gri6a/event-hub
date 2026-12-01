import { test, expect } from '@fixtures/test';
import { buildCustomer } from '../../utils/testData';

// The eligibility check is simulated by the app and takes ~5s to resolve.
const REFUND_CHECK_TIMEOUT = 15_000;

test.describe('Refund eligibility', () => {
  test('single-ticket booking is eligible for a refund', async ({ apiClient, seedEvent, bookingDetailsPage }) => {
    const event = await seedEvent();
    const booking = await apiClient.createBooking(event.id, buildCustomer(), 1);

    await bookingDetailsPage.goto(booking.id);
    await expect(bookingDetailsPage.eventHeading).toHaveText(event.title);

    await bookingDetailsPage.checkRefundEligibility();

    await expect(bookingDetailsPage.refundLoading).toBeVisible();
    await expect(bookingDetailsPage.refundResult).toBeVisible({ timeout: REFUND_CHECK_TIMEOUT });
    await expect(bookingDetailsPage.refundResult).toContainText('Eligible for refund.');
    await expect(bookingDetailsPage.refundResult).toContainText('Single-ticket bookings qualify for a full refund.');
  });

  test('multi-ticket (group) booking is not eligible for a refund', async ({
    apiClient,
    seedEvent,
    bookingDetailsPage,
  }) => {
    const tickets = 3;
    const event = await seedEvent();
    const booking = await apiClient.createBooking(event.id, buildCustomer(), tickets);

    await bookingDetailsPage.goto(booking.id);
    await expect(bookingDetailsPage.eventHeading).toHaveText(event.title);

    await bookingDetailsPage.checkRefundEligibility();

    await expect(bookingDetailsPage.refundLoading).toBeVisible();
    await expect(bookingDetailsPage.refundResult).toBeVisible({ timeout: REFUND_CHECK_TIMEOUT });
    await expect(bookingDetailsPage.refundResult).toContainText('Not eligible for refund.');
    await expect(bookingDetailsPage.refundResult).toContainText(
      `Group bookings (${tickets} tickets) are non-refundable.`,
    );
  });
});
