import { test, expect } from '@playwright/test';

test('dropdown', async({ page }) => {
 
    await page.goto('https://testautomationpractice.blogspot.com/');

    //await page.locator("#country").selectOption({ label: 'India' }); //taking label and visible text

    //await page.locator("#country").selectOption("India"); //taking with visible text

    //await page.locator("#country").selectOption({ value: 'uk' });//taking only the value attribute

    //await page.locator("#country").selectOption({ index: 4 });//using the index value method

    //await page.selectOption("#country", "usa");//taking the value and locator.



})


