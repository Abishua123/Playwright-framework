import test  from '@playwright/test';

test('Amazon login test', async ({page})=>{
    await page.goto('https://www.amazon.in/');
    
    await page.locator("#twotabsearchtextbox").fill("Iphone 17 pro max");

    await page.locator("#nav-search-submit-button").click();

    console.log("Search completed");

    const [newPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.locator("(//span[contains(text(),'iPhone Air 1 TB: Thinnest iPhone Ever, 16.63 cm (6.5″) Display with Promotion up to 120Hz, Powerful A19 Pro Chip, Center Stage Front Camera, All-Day Battery Life; Sky Blue')])[1]").click()

    ]);
    // const allWindows = page.context().pages();
    // console.log(`Total pages: ${allWindows.length}`);

    await newPage.waitForLoadState();
    console.log(`New page URL: ${newPage.url()}`);
    await newPage.getByRole('button', { name: 'Add to Cart' }).click();
    await newPage.waitForTimeout(2000);
      await newPage.locator('#sw-gtc').getByRole('link', { name: 'Go to Cart' }).click();
        await newPage.waitForTimeout(2000);
        await newPage.locator('//span[@data-a-selector="increment-icon"]').click();
    

    
});