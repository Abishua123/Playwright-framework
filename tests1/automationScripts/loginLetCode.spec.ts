import {test, expect} from '@playwright/test';
test('Login to letcode', async ({ page }) => {
    await page.goto('https://letcode.in/edit');
   // await page.setViewportSize({ width: 1920, height: 1080 });
    // Add your login steps here
   await page.getByPlaceholder('Enter first & last name').fill('Abishua');
   
   
    await page.waitForTimeout(5000); // waits 5 seconds
});