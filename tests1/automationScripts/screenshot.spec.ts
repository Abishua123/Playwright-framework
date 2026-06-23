import test from '@playwright/test';

test('Handle frame', async ({page}) => {
    channel: "msedge";
    await page.goto('https://letcode.in/frame');
    
});
test('Handle frames', async ({page}) => {
    channel: "msedge";
    await page.goto('https://letcode.in');

});
test.afterEach(async ({page}) => {
    await page.screenshot({path: Date.now().toString() + '-screenshot.png', fullPage: true});
});