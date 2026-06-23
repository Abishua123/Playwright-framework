import test from '@playwright/test';

test('Handle frames', async ({page}) => {
    await page.goto('https://letcode.in/frame');
    const frameLocator = page.frame({name: 'firstFr'});
    if (frameLocator!=null) {
    await frameLocator.locator('input[name="fname"]').fill('John');
    await frameLocator.locator('input[name="lname"]').fill('Doe');  

    const innerFrames= frameLocator.childFrames();
    console.log('Number of inner frames: ' + innerFrames.length);

    innerFrames[0].locator('input[name="email"]').fill('john.doe@example.com');
    await page.pause();

    //const parentFrame = innerFrames[0].parentFrame();
    }
});