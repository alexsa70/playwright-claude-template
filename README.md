# Playwright TypeScript Template

A GitHub template repository for Playwright E2E tests with TypeScript, Page Object Model, and built-in authentication handling.

## Quick start

```bash
# 1. Clone the repository
git clone https://github.com/your-org/playwright-ts-template.git my-tests
cd my-tests

# 2. Install dependencies
npm install
npx playwright install

# 3. Configure environment
cp .env.example .env
# Edit .env and set BASE_URL, USER_EMAIL, USER_PASSWORD

# 4. Run tests
npm test
```

## Project structure

```
.
├── src/
│   ├── pages/          # Page Object Model classes
│   ├── fixtures/       # Custom Playwright fixtures
│   ├── helpers/        # Shared utility functions
│   └── data/           # Test data (JSON, factories, constants)
├── tests/
│   └── e2e/            # Test files (*.spec.ts)
├── .auth/              # Saved auth session (git-ignored)
├── .claude/
│   ├── agents/         # Claude Code subagent definitions
│   └── skills/         # Claude Code skill definitions
├── global-setup.ts     # Runs once before all tests — handles login
├── playwright.config.ts
└── CLAUDE.md           # Rules for Claude Code
```

## Authentication

Authentication runs once via `global-setup.ts` before any test executes. It logs in using credentials from `.env` and saves the session to `.auth/user.json`. All tests automatically reuse this session via `storageState` in `playwright.config.ts`.

To update the login flow, edit `global-setup.ts` and update the selectors to match your application's login form.

## Writing tests

### Create a Page Object

```typescript
// src/pages/DashboardPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
  }

  async navigate() {
    await super.navigate('/dashboard');
  }
}
```

### Write a test

```typescript
// tests/e2e/dashboard.spec.ts
import { test, expect } from '@fixtures/auth.fixture';
import { DashboardPage } from '@pages/DashboardPage';

test.describe('Dashboard', () => {
  let dashboard: DashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboard = new DashboardPage(page);
    await dashboard.navigate();
  });

  test('should display heading', async () => {
    await expect(dashboard.heading).toBeVisible();
  });
});
```

## NPM scripts

| Command | Description |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run tests with browser visible |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:report` | Open last HTML report |
| `npm run test:chromium` | Run only Chromium tests |
| `npm run lint` | Type-check without emitting |

## Claude Code integration

This template includes Claude Code agents and skills for accelerating test development.

### Agents (`.claude/agents/`)

- **test-generator** — generates test files following project conventions
- **page-object-creator** — scaffolds Page Object classes
- **debug-assistant** — diagnoses failing tests and flaky locators

### Skills (`.claude/skills/`)

Type these in your Claude Code session:

- `/create-page-object` — scaffold a new Page Object
- `/create-test` — scaffold a new test file
- `/fix-locator` — diagnose and repair a broken locator

## Configuration

Key settings in `playwright.config.ts`:

- `testDir` — `./tests`
- `globalSetup` — runs `global-setup.ts` before the test suite
- `storageState` — `.auth/user.json` applied to all tests
- `trace` — captured on first retry
- `screenshot` — captured on failure

## Environment variables

| Variable | Description |
|---|---|
| `BASE_URL` | Root URL of the application under test |
| `USER_EMAIL` | Login email for authentication setup |
| `USER_PASSWORD` | Login password for authentication setup |
