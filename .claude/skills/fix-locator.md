# Skill: Fix Locator

Diagnose and fix a broken or flaky Playwright locator.

## Steps

1. Read the failing test file and the relevant Page Object
2. Identify the broken locator (from error message or user description)
3. Diagnose the cause:
   - **Strict mode violation** → multiple elements match; make it more specific
   - **Element not found** → selector is wrong, element is conditional, or inside iframe/shadow DOM
   - **Timeout** → element exists but is not visible or interactive; add visibility wait
   - **Stale reference** → element re-renders; re-query after the triggering action
4. Propose the fixed locator using this priority:
   - `getByTestId('...')` — best
   - `getByRole('...', { name: '...' })` — second
   - `getByLabel('...')` — for form fields
   - `getByText('...')` — for static content
   - CSS selector — last resort; avoid `nth-child` or positional selectors
5. If `data-testid` is missing from the HTML, suggest the attribute to add to the app source
6. Apply the fix and confirm the locator is scoped correctly (e.g., within a modal or section)

## Output

- Show old locator vs. new locator
- Briefly explain why the new one is more reliable
- If the fix requires a `data-testid` in the app HTML, highlight that as a TODO
