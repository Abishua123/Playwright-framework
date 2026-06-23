import {test, expect} from '@playwright/test';

test('Handle alerts', async ({page}) => {
    await page.goto('https://letcode.in/alert');
   
//first we need to locate the element that triggers the alert, 
// then we need to set up an event listener for the dialog event, 
// and finally we can trigger the alert and handle it in the event listener.
    
    page.on('dialog', async (dialog) => {
        console.log(dialog.message());
        await dialog.accept("Abishua S R");
    });
    page.click('#prompt');
    await page.waitForTimeout(2000);
    //  dialog.dismiss();
    });












