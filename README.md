# event-hub — Playwright E2E tests (TypeScript)

End-to-end UI tests for the [EventHub practice app](https://eventhub.rahulshettyacademy.com).

## Setup
```bash
npm ci
npx playwright install --with-deps
cp .env.example .env   # fill in USER_EMAIL / USER_PASSWORD
```

For CI, add `USER_EMAIL` and `USER_PASSWORD` as repository secrets
(**Settings → Secrets and variables → Actions**).

## Run
| Command | Purpose |
|---|---|
| `npm test` | Run all tests, all browsers |
| `npm run test:chromium` | Chromium only |
| `npm run test:headed` | Headed mode |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:debug` | Debug with inspector |
| `npm run report` | Open last HTML report |
| `npm run codegen` | Record tests |
| `npm run typecheck` | TypeScript check |

## Test coverage
| Spec | Scenarios |
|---|---|
| `tests/e2e/auth.spec.ts` | Log in, log out (and protected route redirect), invalid credentials |
| `tests/e2e/events.spec.ts` | Create an event (admin table + public listing) |
| `tests/e2e/bookings.spec.ts` | Book tickets for an event, booking listed in My Bookings |
| `tests/e2e/refunds.spec.ts` | Refund eligibility: single-ticket booking (eligible), multi-ticket group booking (not eligible) |

## Structure
```
pages/              Page Objects (extend BasePage)
  components/       Shared components (NavBar)
fixtures/test.ts    Custom fixtures — page objects, API client, seeded data with auto-cleanup
utils/api/          EventHub REST API client (test setup/teardown)
utils/testData.ts   Test data factories (unique titles, future dates)
utils/env.ts        Typed access to required environment variables
tests/setup/        Auth setup — logs in once, saves storage state
tests/e2e/          Specs
```

## Conventions
- **Import `test`/`expect` from `@fixtures/test`**, not `@playwright/test`.
- **Locators** prefer roles/labels, then `data-testid`; they live in page objects, assertions live in specs.
- **Auth**: the `setup` project logs in via the UI and saves `playwright/.auth/user.json`; other tests reuse it.
  Auth specs opt out with `test.use({ storageState: { cookies: [], origins: [] } })`.
- **Test data**: preconditions are created through the API (`seedEvent`, `apiClient.createBooking`) so each
  UI test only exercises the flow under test. Every created event is deleted after the test, which also
  removes its bookings.
- **Account limit**: the app keeps at most 6 user-created events per account (the oldest is replaced),
  so workers are capped (3 locally, 1 on CI). Don't raise this without giving each worker its own account.
