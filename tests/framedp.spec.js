import { test, expect } from '@playwright/test';

test('frame', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // Switch to frame 3
    const frame3 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });

    // Fill input inside frame3
    await frame3.fill("input[name='mytext3']", "kanmani");

    // Get child frame inside frame3
    const childFrames = frame3.childFrames();
    const innerFrame = childFrames[0];

    // Click inside child frame
    await innerFrame.locator("//div[@aria-label='Hi, I am the UI.Vision IDE'] //div[@class='vd3tt']//div[@class='rseUEf nQOrEb']").click();

    await page.waitForTimeout(5000);
});