// browser = cromium,firfox,webkit
// browser contex:- independent session he when his own cookies local Storage  and sessionStorage and caches hota he
// it is allows you to simulate multiple users with within the same browser instance
// page: -new toolbar,new window,pop up

import test, { chromium, expect, firefox, webkit } from "@playwright/test";

// test('verify autoplay visible',async ({page})=>
// {
   
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const logo= page.locator(".logo i").nth(0);
//     await expect(logo).toBeVisible();
//     await page.waitForTimeout(5000);
// });
// contex
// test('verify autoplay visible',async ({context})=>
// {
//     const page =await context.newPage();
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const logo= page.locator(".logo i").nth(0);
//     await expect(logo).toBeVisible();
//     await page.waitForTimeout(5000);
// });

// browser
// test('verify autoplay visible',async ({browser})=>
// { 
//     const context = await browser.newContext();
//     const page =await context.newPage();
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const logo= page.locator(".logo i").nth(0);
//     await expect(logo).toBeVisible();
//     await page.waitForTimeout(5000);
// });

// crome
// test('verify autoplay visible',async ({})=>
// { 
//     const browser =await chromium.launch();    
//     const context = await browser.newContext();
//     const page =await context.newPage();
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const logo= page.locator(".logo i").nth(0);
//     await expect(logo).toBeVisible();
//     await page.waitForTimeout(5000);
// });
// 
// firefox
// test('verify autoplay visible',async ({})=>
// { 
//     const browser =await firefox.launch();    
//     const context = await browser.newContext();
//     const page =await context.newPage();
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const logo= page.locator(".logo i").nth(0);
//     await expect(logo).toBeVisible();
//     await page.waitForTimeout(5000);
// });

test('verify autoplay visible',async ({})=>
{ 
    const browser =await webkit.launch();    
    const context = await browser.newContext();
    const page =await context.newPage();
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const logo= page.locator(".logo i").nth(0);
    await expect(logo).toBeVisible();
    await page.waitForTimeout(5000);
});