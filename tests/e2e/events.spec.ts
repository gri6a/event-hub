import { test, expect } from '@fixtures/test';
import { buildEvent } from '../../utils/testData';

test.describe('Event management', () => {
  test('user can create a new event', async ({ adminEventsPage, eventsPage, trackEventForCleanup }) => {
    const event = buildEvent({ category: 'Conference', city: 'Bangalore', price: 250, totalSeats: 40 });

    await adminEventsPage.goto();
    const eventId = await adminEventsPage.createEvent(event);
    trackEventForCleanup(eventId);

    await expect(adminEventsPage.eventCreatedToast).toBeVisible();

    const row = adminEventsPage.eventRow(event.title);
    await expect(row).toBeVisible();
    await expect(row).toContainText(event.category);
    await expect(row).toContainText(event.city);
    await expect(row).toContainText(`$${event.price}`);
    await expect(row).toContainText(`${event.totalSeats}/${event.totalSeats}`);

    // The new event is published to the public events listing.
    await eventsPage.goto();
    const card = eventsPage.eventCard(event.title);
    await expect(card).toBeVisible();
    await expect(card).toContainText(event.venue);
    await expect(card.getByTestId('book-now-btn')).toHaveText('Book Now');
  });
});
