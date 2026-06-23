import { test, expect } from '@playwright/test';

test('Upload using file chooser', async ({ page }) => {

  await page.goto('https://practice.expandtesting.com/upload');
//if input element is specified with type file, we can directly set the file to be uploaded using setInputFiles method
  await page.setInputFiles('//input[@data-testid="file-input"]', 'C:\\agui-deployment\\lab-stay-aks-000\\agui-service\\agui-service-configmap.yml');
await page.waitForTimeout(5000); // waits 5 seconds

//when input is not specified with type file, we can use file chooser to set the file to be uploaded
// page.on('filechooser', async (fileChooser) => {
//   // Set the file to be uploaded
//   await fileChooser.setFiles('C:\\agui-deployment\\lab-stay-aks-000\\agui-service\\agui-service-configmap.yml');
// }
// await page.click('//button[@data-testid="upload-button"]'); // Click the button to trigger the file chooser
});