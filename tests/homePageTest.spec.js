// const { test, expect } = require('@playwright/test');
import { test, expect } from '@playwright/test';
test('home page', async ({ page }) => {
    
    await page.goto('https://www.amazon.com/');


    const pagetitle = await page.title();
    console.log('page title is:', pagetitle);
    await expect(page).toHaveTitle('Amazon.com. Spend less. Smile more.');

    const pageURL = page.url();
    console.log('page URL is:', pageURL);
    await expect(page).toHaveURL('https://www.amazon.com/');

    await page.close();

});

    






