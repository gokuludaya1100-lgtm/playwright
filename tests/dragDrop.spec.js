import { test, expect } from '@playwright/test';

test('dragDrop', async({ page } ) => {
    
    await page.goto('https://testautomationpractice.blogspot.com/');

    /*const drag = page.locator('#draggable');
    const drop = page.locator('#droppable');

    await drag.hover();
    await page.mouse.down();

    await drop.hover();
    await page.mouse.up();*/

    // method 2
    
    await page.locator('#draggable').dragTo(page.locator('#droppable'));
    await page.waitForTimeout(5000);
    

})