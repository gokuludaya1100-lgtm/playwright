import { test, expect } from '@playwright/test';

test('checkbox', async({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const checkboxlocator = [
        "//input[@id='friday' and @type='checkbox']",
        "//input[@id='saturday' and @type='checkbox']",
        "//input[@id='sunday' and @type='checkbox']"

    ];

    for (const check of checkboxlocator)
    {
    
        const checkbox = page.locator(check);

        await checkbox.check();
        
        await expect(checkbox).toBeChecked();
    }
    
    for (const checkboxx of checkboxlocator) {

        const checkbox = page.locator(checkboxx);
        if (await checkbox.isChecked())
        {
            await checkbox.uncheck();
        }
        await checkbox.not.toBeChecked();
    }
    await page.close();
})







