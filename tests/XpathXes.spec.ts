import test, { expect } from "@playwright/test";

test('Xpath Axes', async({page})=>
{
    await page.goto("https://www.w3schools.com/Html/html_tables.asp");
    const table = page.locator("//td[contains(text(),'Germany')]");
    await expect(table).toHaveText("Germany");
    await page.waitForTimeout(5000);
});