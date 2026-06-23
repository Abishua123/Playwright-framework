import test from '@playwright/test';
import LoginPage from '../pages/LoginPage';

test('Login Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('abishuaabi@gmail.com', 'Agl@1567242589');

    await page.waitForTimeout(5000); // Wait for 5 seconds to allow the page to load after login
    const currentUrl = page.url();
    if (currentUrl.includes('https://app-page-9649.lightning.force.com/lightning/o/Contact/list?filterName=AllContacts')){
            console.log('Login successful');
        }else{
            console.error('Login failed');
        }
});