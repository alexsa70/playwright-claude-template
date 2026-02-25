import { test as base, Page } from '@playwright/test';

type AuthFixtures = {
  authenticatedPage: Page;
};

/**
 * Extends the base test with an authenticated page fixture.
 * Authentication state is loaded from .auth/user.json (set in playwright.config.ts).
 * Re-export `expect` so tests only need to import from this file.
 */
export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // storageState is already applied via playwright.config.ts
    // Add any post-auth navigation or setup here if needed
    await use(page);
  },
});

export { expect } from '@playwright/test';
