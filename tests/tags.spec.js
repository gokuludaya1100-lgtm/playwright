import { test, expect } from '@playwright/test';

test.fixme('@smoke', async ({ page }) => {

    await page.goto('https://www.amazon.com/');
    await expect(page).toHaveURL('https://www.amazon.com/')

});

test('test2', async ({ page }) => {
    
    await page.goto('https://www.flipkart.com/');
    await expect(page).toHaveURL('https://www.flipkart.com/')

})

test('test3', async ({ page }) => {
    
    await page.goto('https://www.myntra.com/');
    await expect(page).toHaveURL('https://www.myntra.com/')
})