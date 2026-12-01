import { request, type APIRequestContext, expect } from '@playwright/test';
import type { CustomerData, EventData } from '../testData';

/** Retries on transient network errors (e.g. ECONNRESET); HTTP error statuses are not retried. */
const NETWORK_RETRIES = 3;

export interface CreatedEvent {
  id: number;
  title: string;
}

export interface CreatedBooking {
  id: number;
  bookingRef: string;
  quantity: number;
}

/**
 * Thin client over the EventHub REST API, used for fast test setup and teardown
 * so that UI tests only exercise the flow under test.
 */
export class EventHubApiClient {
  private constructor(private readonly context: APIRequestContext) {}

  static async create(apiUrl: string, credentials: { email: string; password: string }): Promise<EventHubApiClient> {
    const anonymous = await request.newContext();
    const response = await anonymous.post(`${apiUrl}/auth/login`, { data: credentials, maxRetries: NETWORK_RETRIES });
    await expect(response, 'API login failed').toBeOK();
    const { token } = await response.json();
    await anonymous.dispose();

    const context = await request.newContext({
      baseURL: apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`,
      extraHTTPHeaders: { Authorization: `Bearer ${token}` },
    });
    return new EventHubApiClient(context);
  }

  async createEvent(event: EventData): Promise<CreatedEvent> {
    const response = await this.context.post('events', {
      maxRetries: NETWORK_RETRIES,
      data: {
        title: event.title,
        description: event.description,
        category: event.category,
        venue: event.venue,
        city: event.city,
        eventDate: new Date(event.dateTime).toISOString(),
        price: event.price,
        totalSeats: event.totalSeats,
      },
    });
    await expect(response, 'Creating event via API failed').toBeOK();
    const { data } = await response.json();
    return { id: data.id, title: data.title };
  }

  async deleteEvent(eventId: number): Promise<void> {
    const response = await this.context.delete(`events/${eventId}`, { maxRetries: NETWORK_RETRIES });
    // 404 is fine: the event may already be gone (e.g. removed by the test itself).
    if (response.status() !== 404) {
      await expect(response, `Deleting event ${eventId} via API failed`).toBeOK();
    }
  }

  async createBooking(eventId: number, customer: CustomerData, quantity: number): Promise<CreatedBooking> {
    const response = await this.context.post('bookings', {
      maxRetries: NETWORK_RETRIES,
      data: {
        eventId,
        quantity,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
      },
    });
    await expect(response, 'Creating booking via API failed').toBeOK();
    const { data } = await response.json();
    return { id: data.id, bookingRef: data.bookingRef, quantity: data.quantity };
  }

  async dispose(): Promise<void> {
    await this.context.dispose();
  }
}
