import { test, expect } from '@playwright/test';

test('handlingTables', async ({ page }) => {
    
    await page.goto('https://testautomationpractice.blogspot.com/');

   const table = page.locator('#productTable');

    //const rows=table.locator('tr');

    //console.log('number of rows', await rows.count());

    const column = table.locator('td');

    console.log('number of columns',await column.count());

  



    

    
})

 