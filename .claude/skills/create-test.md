# Skill: Create Test

Generate a Playwright test file for the feature described by the user.

## Steps

1. Clarify (or infer): feature name, URL path, scenarios to cover, whether auth is required
2. Check `src/pages/` for an existing Page Object — use it if found, otherwise note that one should be created first
3. Determine the correct import: `src/fixtures/auth.fixture.ts` (auth required) or `@playwright/test` (no auth)
4. Create the file at `tests/e2e/<feature-name>.spec.ts`
5. Structure: imports → `test.describe` → `test.beforeEach` (navigation) → individual `test()` cases
6. Each test covers one behavior; use descriptive names: `'should show error on empty form submission'`
7. Summarize: file created, scenarios covered, any Page Objects still needed

## Rules

- Import `test` and `expect` from `@fixtures/auth.fixture` unless the test intentionally skips auth
- Use `test.describe` to group related scenarios
- Never share state between tests — `beforeEach` resets to a known state
- Prefer `await expect(locator).toBeVisible()` over raw `waitFor`
