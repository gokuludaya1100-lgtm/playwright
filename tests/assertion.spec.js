import { test, expect } from '@playwright/test';

test('assertion', async ({ page }) => {
    
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics')
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics');

   1. // to have title concept.
    await expect(page).toHaveTitle('nopCommerce demo store. Register');

   2. //to be visisble concept.
    const details = page.locator('Your Personal Details');

   3. //to be enabled concept.
    const search = page.locator('.search-box-text ui-autocomplete-input');

   4. //to be checked concept.
    const checkbox = page.locator('#gender-female');

   5. //to have attribute concept.
    const attribute = page.locator('#register-button');

   6.//to have text concept.
    const text = page.locator('.Follow us');

   7.//to have value concept.
    const email = page.locator('#Email');
    
   8.//to contain test concept.
    const halfword = page.locator('Personal');

    9.//to be attached concept.
    //const locator = page.getByLabel('Subscribe to newsletter');
    //await expect(locator).toBeChecked();
    




    
    

});
