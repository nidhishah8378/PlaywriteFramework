import { chromium, test } from '@playwright/test';
test('TimeStamp Screenshot', async ({},testInfo) => {
    const browser = await chromium.launch();
    const context = await browser.newContext({recordVideo:
        {
            dir:'C:\\VCCodeAugBatch\\tests\\Video',
            size:{
            width:1280,
            height:720
        }
    }
});
const page = await context.newPage();
    await page.goto('https://www.google.com/');
    const search=page.locator("//textarea[@name='q']");
    await search.fill("Testing");
    await page.waitForTimeout(5000);
})