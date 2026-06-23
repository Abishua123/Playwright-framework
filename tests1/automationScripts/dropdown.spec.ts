import {test, expect} from '@playwright/test';

// test('Handle dropdowns', async ({page}) => {
//     await page.goto('https://letcode.in/dropdowns);
//     const dropdown = page.locator('#fruits');
//     await dropdown.selectOption('2');
//     await page.waitForTimeout(2000);
// });

// test('Handle multiple dropdowns with selectOption', async ({page}) => {
//     await page.goto('https://letcode.in/dropdowns');
//     const dropdown = page.locator('#superheros');
//     await dropdown.selectOption([{value: '2'}, {value: '3'}]);
//     await page.waitForTimeout(2000);
// }); 
// test('Handle multiple dropdowns with selectOption and label', async ({page}) => {
//     await page.goto('https://letcode.in/dropdowns');
//     const dropdown = page.locator('#superheros');
//     await dropdown.selectOption([{label: 'Batman'}, {label: 'Superman'}]);
//     await page.waitForTimeout(2000);
// }); 
// test('Handle multiple dropdowns with selectOption and index', async ({page}) => {
//     await page.goto('https://letcode.in/dropdowns');
//     const dropdown = page.locator('#superheros');
//     await dropdown.selectOption([{index: 2}, {index: 3}]);
//     await page.waitForTimeout(2000);
// });

// test('count of options in dropdown', async ({page}) => {
    
//     const optionCount = await page.locator('#lang option').count();
//     console.log(`Total options: ${optionCount}`);
//     await page.waitForTimeout(2000);
// });

// test('last option in dropdown', async ({page}) => {
//     await page.goto('https://letcode.in/dropdowns');
//     const lastOption = await page.locator('#lang option').last().textContent();
//     console.log(`Last option: ${lastOption}`);
//     await page.waitForTimeout(2000);
// });

test('select an option and print the selected option', async ({page}) => {
    await page.goto('https://letcode.in/dropdowns');
    const dropdown = page.locator('#country');
    await dropdown.selectOption({label: 'India'});
    const selectedOption = await dropdown.locator('option:checked').textContent();
    console.log(`Selected option: ${selectedOption}`);
    await page.waitForTimeout(2000);
});

// Example HTML:
// <select id="country">
//     <option value="IN">India</option>
//     <option value="US">USA</option>
// </select>
// Select by visible text:
// await page.locator("#country").selectOption({ label: "India" });
// Select by value:
// await page.locator("#country").selectOption("IN");
// Select by index:
// await page.locator("#country").selectOption({ index: 0 });