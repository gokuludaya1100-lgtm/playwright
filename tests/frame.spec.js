    import { test, expect } from '@playwright/test';

    test('frame', async ({ page }) => {

        await page.goto('https://ui.vision/demo/webtest/frames/');

        


    /* const frame4 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_4.html' });
        await frame4.fill("input[name='mytext4']", "gokul");
        await page.waitForTimeout(5000);*/


    /* const frame1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' });
        await frame1.fill("input[name='mytext1']", "harish");
        await page.waitForTimeout(5000);*/

        /*const frame3 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
        await frame3.fill("input[name='mytext3']", "kanmani");
        await page.waitForTimeout(5000);*/


        /*const frame2 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_2.html' });
        await frame2.fill("input[name='mytext2']", "farook");
        await page.waitForTimeout(5000);*/

        
        /*const frame5 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_5.html' });
        await frame5.fill("input[name='mytext5']", "kabib");
        await page.waitForTimeout(5000);*/

        const childframes = frame3.childFrames();
        childframes[0].locator("//div[@aria-label='Hi, I am the UI.Vision IDE'] /div[@class='vd3tt']//div[@class='rseUEf nQOrEb']").click();
        await page.waitForTimeout(5000);
        
    })