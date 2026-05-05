// const { test, expect } = require('@playwright/test');
//import { test, expect } from '@playwright/test';
//test('home page', async ({ page }) => {
    
   // await page.goto('https://www.meesho.com/');


   // const pagetitle = await page.title('Online Shopping Site for Fashion, Electronics, Home & More | Meesho');
   console.log('page title is:', pagetitle);
    await expect(page).toHaveTitle('Online Shopping Site for Fashion, Electronics, Home & More | Meesho');

    //const pageURL = page.url();
    console.log('page URL is:', pageURL);
    await expect(page).toHaveURL('https://www.meesho.com/');

    //await page.close();

//});


    






