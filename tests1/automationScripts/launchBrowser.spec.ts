import { test, expect } from '@playwright/test';

test('Launch Chromium Browser', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await page.waitForTimeout(10000); // waits 10 seconds
    
});

// test → used to define a test case
// expect → used for assertions (validation)
// In your code, expect is imported but not used yet
// 'Launch Chromium Browser' → test name (just a label)
// async → allows use of await
// { page } → Playwright gives you a ready-to-use browser page
// You don’t need to launch browser manually