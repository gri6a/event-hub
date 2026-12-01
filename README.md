# event-hub — Playwright E2E tests (TypeScript)

## Setup
```bash
npm ci
npx playwright install --with-deps
cp .env.example .env   # set BASE_URL
```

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

## Structure
```
pages/       Page Objects (extend BasePage)
fixtures/    Custom test fixtures — import { test, expect } from '@fixtures/test'
tests/e2e/   Specs
```
