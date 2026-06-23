import {test} from '@playwright/test';

test('Drag and Drop', async ({page}) => {
    await page.goto('https://letcode.in/droppable');
    const source = page.locator('#draggable');
    const target = page.locator('#droppable');
    if (source!=null && target!=null) {
     const sourceBox = await source.boundingBox();
     const targetBox = await target.boundingBox();
     if (sourceBox!=null && targetBox!=null) {
        await page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2);
        await page.mouse.down();
        await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2);
        await page.mouse.down();
        
    await page.waitForTimeout(5000);
     }   

    }


});