export type EventCategory = 'Conference' | 'Concert' | 'Sports' | 'Workshop' | 'Festival';

export interface EventData {
  title: string;
  description: string;
  category: EventCategory;
  city: string;
  venue: string;
  /** Local date-time, format accepted by <input type="datetime-local">: YYYY-MM-DDTHH:mm */
  dateTime: string;
  price: number;
  totalSeats: number;
}

export interface CustomerData {
  name: string;
  email: string;
  phone: string;
}

function uniqueSuffix(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function toDateTimeLocal(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function buildEvent(overrides: Partial<EventData> = {}): EventData {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  date.setHours(18, 30, 0, 0);

  return {
    title: `E2E Event ${uniqueSuffix()}`,
    description: 'Event created by Playwright automated tests.',
    category: 'Workshop',
    city: 'Pune',
    venue: 'Automation Hall, Test Street 1',
    dateTime: toDateTimeLocal(date),
    price: 100,
    totalSeats: 50,
    ...overrides,
  };
}

export function buildCustomer(overrides: Partial<CustomerData> = {}): CustomerData {
  return {
    name: 'Jane Tester',
    email: `jane.tester+${uniqueSuffix()}@test.com`,
    phone: '+447000000001',
    ...overrides,
  };
}
