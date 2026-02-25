import { chromium, FullConfig } from '@playwright/test';
import * as fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

async function globalSetup(_config: FullConfig) {
  const { BASE_URL, USER_EMAIL, USER_PASSWORD } = process.env;

  if (!BASE_URL || !USER_EMAIL || !USER_PASSWORD) {
    throw new Error(
      'Missing required environment variables: BASE_URL, USER_EMAIL, USER_PASSWORD'
    );
  }

  // Ensure .auth directory exists
  if (!fs.existsSync('.auth')) {
    fs.mkdirSync('.auth', { recursive: true });
  }

  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    await page.goto(`${BASE_URL}/login`);

    // TODO: Update selectors to match your application's login form
    await page.fill('[name="email"]', USER_EMAIL);
    await page.fill('[name="password"]', USER_PASSWORD);
    await page.click('[type="submit"]');

    // TODO: Update the URL pattern to match your post-login redirect
    await page.waitForURL('**/dashboard', { timeout: 10_000 });

    await page.context().storageState({ path: '.auth/user.json' });
    console.log('✓ Authentication successful — session saved to .auth/user.json');
  } catch (error) {
    console.error('✗ Authentication failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

export default globalSetup;
