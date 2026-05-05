import { test, expect } from '@playwright/test';

test('automation', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    /*   await page.waitForSelector("#singleFileInput");
       await page.locator("#singleFileInput").click();
       await page.locator("#singleFileInput").setInputFiles("files/Gokul Resume (1) (1).pdf");
       await page.waitForTimeout(5000);*/

    await page.locator('#multipleFilesInput').setInputFiles
    
        (['files\\Gokul Resume (1) (1).pdf',
            'files\\Gokulraj.U Resume (3).pdf'
         



        ]);
    
    const result = page.locator('#multipleFilesInput');

    await expect(result).toBeEnabled()
    
    await page.waitForTimeout(5000);

    
    

    
  







    
    
    
})
