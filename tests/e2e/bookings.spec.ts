import { test, expect } from '@fixtures/test';
import { buildCustomer } from '../../utils/testData';

test.describe('Bookings', () => {
  test('user can book tickets for an event', async ({
    page,
    seedEvent,
    eventsPage,
    eventDetailsPage,
    myBookingsPage,
  }) => {
    const event = await seedEvent({ price: 120 });
    const customer = buildCustomer();
    const tickets = 2;

    await eventsPage.goto();
    await eventsPage.openBooking(event.title);
    await expect(eventDetailsPage.heading).toHaveText(event.title);

    await eventDetailsPage.book(customer, tickets);

    await expect(eventDetailsPage.bookingConfirmedHeading).toBeVisible();
    await expect(eventDetailsPage.bookingRefLabel).toHaveText(/^[A-Z]-[A-Z0-9]{6}$/);
    await expect(eventDetailsPage.confirmationPanel).toContainText(customer.name);
    await expect(eventDetailsPage.confirmationPanel).toContainText(`$${event.data.price * tickets}`);
    const bookingRef = await eventDetailsPage.bookingRef();

    // The booking is listed under My Bookings.
    await eventDetailsPage.viewMyBookingsLink.click();
    await expect(page).toHaveURL('/bookings');
    const card = myBookingsPage.bookingCard(bookingRef);
    await expect(card).toBeVisible();
    await expect(card).toContainText(event.title);
    await expect(card).toContainText(`${tickets} tickets`);
    await expect(card).toContainText('confirmed');
  });
});
