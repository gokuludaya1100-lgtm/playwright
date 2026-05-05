import { test, expect } from '@playwright/test';

test('amazon', async ({ page }) => {
    
    await page.goto('https://www.amazon.com/');

    await page.locator('#twotabsearchtextbox').fill('laptop');

    await page.click("#nav-search-submit-button");

    await page.check("//a[@aria-label='Apply 16 GB filter to narrow results'] //i[@class='a-icon a-icon-checkbox']")
    

    await page.close();
})