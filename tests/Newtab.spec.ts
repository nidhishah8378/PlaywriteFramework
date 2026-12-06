import { test, expect } from '@playwright/test';

test("Verify that we are on Playwright Locators page", async({browser})=>
{
   // browser use kriye ne to pahela browser, contex, and pachi page ave
   const contex = await browser.newContext();
   const page = await contex.newPage();

   await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
   const logo= page.locator(".logo i").nth(0);
   await expect(logo).toBeVisible();
   const button = page.locator('button', {hasText:'New Tab'}).click();
   await page.waitForTimeout(5000);
});