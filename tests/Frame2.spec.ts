import test, { expect } from "@playwright/test";

test('verify autoplay visible',async ({page})=>
{

    await page.goto('https://sdetqa.vercel.app/autoplay');

    const frame1 = page.frameLocator('iframe[srcdoc]').first();

    const frame2 = frame1.frameLocator('iframe');

    const innerinput = frame2.locator('#innerInput');

    await innerinput.fill('Hello Playwright');

    await expect(innerinput).toHaveValue('Hello Playwright');
      await page.waitForTimeout(5000);
});