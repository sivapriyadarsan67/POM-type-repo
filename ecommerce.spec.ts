import { test } from '@playwright/test';
import { LoginPage } from '../LoginPage';
import { ProductPage } from '../ProductPage';
import { CartPage } from '../CartPage';

test('E-commerce purchase', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded

    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.clickLogin();
    await page.waitForTimeout(10000);
    await productPage.addBackpack();
    await productPage.clickCart();

    await cartPage.clickCheckout();
    await page.waitForTimeout(5000);
});