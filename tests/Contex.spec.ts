import test, { chromium, expect, firefox, webkit } from "@playwright/test";

 test('verify autoplay visible',async ({})=>
{
   const browser = await chromium.launch();
   const contex1 = await browser.newContext();
   const contex2 = await browser.newContext();
   const page1 =await contex1.newPage();
   const page2 =await contex2.newPage();
   await page1.goto("https://sdetqa.vercel.app/autoplay");
   await page2.goto("https://www.google.com/") ;
   page1.waitForTimeout(5000);
   page2.waitForTimeout(5000);
   await page1.close();
   await contex1.close();
   await browser.close();
});