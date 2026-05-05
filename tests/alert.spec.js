import { test, expect } from '@playwright/test';

test('Alert', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

//     page.on('dialog', async dialog => {
        
//         expect(dialog.type()).toBe('alert');
//         expect(dialog.message()).toBe('I am an alert box!');
//         await dialog.accept();
        
//     })

//     await page.click("//button[@id='alertBtn']");
//     await page.waitForTimeout(5000);
    
// })

    page.on('dialog', async (dialog) => {
    
        expect(dialog.type()).toBe('prompt');
        
        expect(dialog.message()).toBe("Please enter your name:");
        expect(dialog.defaultValue()).toBe("Harry Potter");
        expect(dialog.accept('Harry Potter'));
    })
    
    await page.click("//button[@id='promptBtn']");
    
    await expect(page.locator("//p[@id='demo']")).toHaveText('Hello Harry Potter! How are you today?');



    await page.waitForTimeout(5000);

    await page.close();
    

})