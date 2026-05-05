import { test, expect } from '@playwright/test';

test('Alert', async ({ page }) => {

   
   /* await page.locator('#nav-search-submit-button').click();
    await page.locator('.a-size-large product-title-word-break');
    await page.locator('#buy-now-button');

    await page.waitForTimeout(5000);*/

    await page.goto('https://www.amazon.com/');
    await page.locator('#twotabsearchtextbox').fill('laptop');
    await page.locator('#nav-search-submit-button').click();
    



})