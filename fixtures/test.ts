import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { HomePage } from '@pages/HomePage';
import { AdminEventsPage } from '@pages/AdminEventsPage';
import { EventsPage } from '@pages/EventsPage';
import { EventDetailsPage } from '@pages/EventDetailsPage';
import { MyBookingsPage } from '@pages/MyBookingsPage';
import { BookingDetailsPage } from '@pages/BookingDetailsPage';
import { EventHubApiClient, type CreatedEvent } from '../utils/api/EventHubApiClient';
import { buildEvent, type EventData } from '../utils/testData';
import { env } from '../utils/env';

type SeededEvent = CreatedEvent & { data: EventData };

type PageFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  adminEventsPage: AdminEventsPage;
  eventsPage: EventsPage;
  eventDetailsPage: EventDetailsPage;
  myBookingsPage: MyBookingsPage;
  bookingDetailsPage: BookingDetailsPage;
};

type DataFixtures = {
  /** Registers an event id to be deleted after the test (deleting an event also removes its bookings). */
  trackEventForCleanup: (eventId: number) => void;
  /** Creates an event through the API; it is deleted automatically after the test. */
  seedEvent: (overrides?: Partial<EventData>) => Promise<SeededEvent>;
};

type WorkerFixtures = {
  apiClient: EventHubApiClient;
};

export const test = base.extend<PageFixtures & DataFixtures, WorkerFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  adminEventsPage: async ({ page }, use) => use(new AdminEventsPage(page)),
  eventsPage: async ({ page }, use) => use(new EventsPage(page)),
  eventDetailsPage: async ({ page }, use) => use(new EventDetailsPage(page)),
  myBookingsPage: async ({ page }, use) => use(new MyBookingsPage(page)),
  bookingDetailsPage: async ({ page }, use) => use(new BookingDetailsPage(page)),

  apiClient: [
    async ({}, use) => {
      const client = await EventHubApiClient.create(env.apiUrl, env.user);
      await use(client);
      await client.dispose();
    },
    { scope: 'worker' },
  ],

  trackEventForCleanup: async ({ apiClient }, use) => {
    const eventIds: number[] = [];
    await use((id) => eventIds.push(id));
    for (const id of eventIds) {
      await apiClient.deleteEvent(id);
    }
  },

  seedEvent: async ({ apiClient, trackEventForCleanup }, use) => {
    await use(async (overrides) => {
      const data = buildEvent(overrides);
      const created = await apiClient.createEvent(data);
      trackEventForCleanup(created.id);
      return { ...created, data };
    });
  },
});

export { expect } from '@playwright/test';
