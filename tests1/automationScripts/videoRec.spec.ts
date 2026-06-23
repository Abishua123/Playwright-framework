import{test,expect}from'@playwright/test';
test.use({
    video:'on'
})

test('Record the video of execution', async ({page})=>{
    await page.goto('https://letcode.in/');
  await page.getByRole('link', { name: 'Explore Workspace' }).click();
  await page.getByRole('link', { name: 'All in One' }).click();
  await page.locator('#firstname').click();
  await page.locator('#firstname').fill('Abishua');
  await page.locator('#firstname').press('Tab');
  await page.locator('#lasttname').fill('S R');
  await page.locator('#lasttname').press('Tab');
  await page.getByRole('textbox', { name: 'Email input' }).fill('abishua@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('9952845227');
  await page.getByRole('textbox', { name: 'Address Line-1' }).click();
  await page.getByRole('textbox', { name: 'Address Line-1' }).fill('Adyar');
  await page.getByRole('textbox', { name: 'Address Line-2' }).click();
  await page.getByRole('textbox', { name: 'Address Line-2' }).fill('Chennai');
  await page.getByRole('textbox', { name: 'State' }).click();
  await page.getByRole('textbox', { name: 'State' }).fill('TN');
  await page.getByRole('textbox', { name: 'Postal-Code' }).click();
  await page.getByRole('textbox', { name: 'Postal-Code' }).fill('600113');
  await page.getByRole('combobox').nth(1).selectOption('India');
  await page.locator('#Date').fill('2001-03-05');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'I agree to the terms and' }).check();
  await page.getByRole('button', { name: 'Submit' }).click(); 
})