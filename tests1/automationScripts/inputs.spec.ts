import {test, expect} from '@playwright/test';

test('Test with different inputs', async ({page}) => {
    await page.goto('https://letcode.in/edit');
    await page.locator('#fullName').fill('Abishua S R');
    await page.locator('#join').click();
    await page.keyboard.press('End');
    await page.keyboard.type(' - Automation Tester');

    const getMeValue = await page.getAttribute('#getMe', 'value');
    console.log(getMeValue);
    await page.locator('#clearMe').clear();
    const checkDisabled = page.locator('#noEdit');               
    if (await checkDisabled.isDisabled()) {
        console.log('The element is disabled');
    } else {        
        console.log('The element is enabled');
    }   
    await page.waitForTimeout(10000); // waits 5 seconds
});