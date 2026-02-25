# Skill: Create Page Object

Create a new Page Object Model class for the page described by the user.

## Steps

1. Ask the user (or infer from context): page name, URL path, key locators needed, and key actions
2. Read `src/pages/BasePage.ts` to confirm the base class API
3. Check `src/pages/` for any existing page objects to avoid duplication
4. Create the file at `src/pages/<PageName>.ts` extending `BasePage`
5. Define `readonly` locators using `data-testid` / ARIA roles / `getByLabel`
6. Add action methods for each significant user interaction
7. If any helper logic would be reused across pages, suggest adding it to `src/helpers/`
8. Summarize: file created, locators defined, actions exposed

## Rules

- Never add `expect` calls inside Page Objects
- Always call `super(page)` in the constructor
- Keep method names as user-facing verbs: `login()`, `addToCart()`, `confirmOrder()`
