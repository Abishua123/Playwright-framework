import {test, expect} from '@playwright/test';

// test('single window handling', async ({page}) => {
//     await page.goto('https://letcode.in/window');
    
//     const [newPage] = await Promise.all([
//         page.context().waitForEvent('page'),
//         page.click('#home')
//     ]);
//     await newPage.waitForLoadState();
//     console.log(`New page URL: ${newPage.url()}`);
//     expect(newPage.url()).toContain('https://letcode.in/');
//     await page.waitForTimeout(2000);
//     //await newPage.close();
//     await page.bringToFront();
//     await page.waitForTimeout(2000);
// }); 

test('multiple window handling', async ({page}) => {
    await page.goto('https://letcode.in/window');   
    const [newPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.click('#multi')
    ]);
    await newPage.waitForLoadState();
    const allWindows = page.context().pages();
    console.log(`Total pages: ${allWindows.length}`);
    allWindows.forEach(page => {
        console.log(page.url());
    });
    await allWindows[1].bringToFront();
    allWindows[1].on('dialog', async (dialog) => {
         console.log('Message:', dialog.message());
         dialog.accept();
         await page.pause();
    });
    await allWindows[1].click('#accept');
  
    
});