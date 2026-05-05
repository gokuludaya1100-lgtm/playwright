import { test, expect } from '@playwright/test';

test('locating multiple elements',async({ page }) => {

    await page.goto('https://www.amazon.com/');

    const links = await page.$$('a');

    for (const link of links)
    {
        const linkText = await link.innerText();
        console.log(linkText);
    

}})
    

//import {test,expect} from '@playwright/test';

test('Watch Xaxes', async({page})=>{

    await page.goto('https://www.amazon.in/');
    
    await page.getByPlaceholder('Search Amazon.in').fill('watch for man');

    await page.locator('#nav-search-submit-button').click();

    await page.waitForSelector("//div[@data-component-type='s-search-result']");
    
    const advanceXpath =  page.locator("//div[@data-component-type='s-search-result']//span[@class='a-price']//span[@class='a-offscreen']");
    const axp = await advanceXpath.count();

    for(let i=0;i<axp;i++){

        const a= await advanceXpath.nth(i).innerText();

        console.log(a)
    }


    await page.close();

   

})
