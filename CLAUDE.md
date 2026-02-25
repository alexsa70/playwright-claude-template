# Claude Code — Project Rules

This is a Playwright TypeScript E2E test project. Follow these rules for all code generation and edits.

## Project structure

```
src/pages/        — Page Object Model classes (extend BasePage)
src/fixtures/     — Custom test fixtures (auth, etc.)
src/helpers/      — Shared utility functions
src/data/         — Test data (JSON, factories, constants)
tests/e2e/        — Test files (*.spec.ts)
.auth/            — Saved auth state (git-ignored, generated at runtime)
.claude/agents/   — Subagent definitions
.claude/skills/   — Skill definitions
```

## Code conventions

- **Locator priority**: `getByTestId` → `getByRole` → `getByLabel` → `getByText` → CSS
- **Never** use XPath or positional CSS selectors (`nth-child`)
- **Never** put `expect` calls inside Page Objects — assertions belong in test files
- **Always** import `test` and `expect` from `src/fixtures/auth.fixture` (not `@playwright/test`) unless the test explicitly skips authentication
- Page Objects must extend `BasePage` and call `super(page)` in the constructor
- Test files live in `tests/e2e/` and are named `<feature>.spec.ts`
- Use `test.describe` to group related tests; use `test.beforeEach` for setup/navigation

## Authentication

- Auth is handled once in `global-setup.ts`, which saves session to `.auth/user.json`
- `playwright.config.ts` injects `storageState: '.auth/user.json'` for all tests
- Do **not** add manual login steps inside tests or Page Objects
- If auth breaks, first check that `.env` is configured correctly

## Environment

- Copy `.env.example` → `.env` and fill in real values before running tests
- Required variables: `BASE_URL`, `USER_EMAIL`, `USER_PASSWORD`

## Available agents (`.claude/agents/`)

| Agent | Use when |
|---|---|
| `test-generator` | You need a new `*.spec.ts` file |
| `page-object-creator` | You need a new Page Object class |
| `debug-assistant` | A test is failing and you need root-cause analysis |

## Available skills (`.claude/skills/`)

- `/create-page-object` — scaffold a new Page Object
- `/create-test` — scaffold a new test file
- `/fix-locator` — diagnose and repair a broken locator

## What NOT to do

- Do not run `npm install` — instruct users to run it themselves after cloning
- Do not commit `.auth/user.json`, `.env`, `node_modules/`, or `test-results/`
- Do not add `console.log` to test files; use Playwright's built-in reporter
- Do not add retries or `page.waitForTimeout` as a fix for flaky tests — find the root cause
