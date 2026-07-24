import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify user can login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);    
    await loginPage.openWebsite();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify login is successful
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

});