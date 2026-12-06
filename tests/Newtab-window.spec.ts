import { test, expect } from '@playwright/test';
import { log } from 'console';



test("Verify New tab", async({browser})=>
{
   // browser use kriye ne to pahela browser, contex, and pachi page ave
   const contex = await browser.newContext();
   const page = await contex.newPage();

   await page.goto("https://sdetqa.vercel.app/autoplay");
   const logo= page.locator(".logo i").nth(0);
   await expect(logo).toBeVisible();
    
   
   // aa ek method che aa evu k che argument array le che and returen array kre che 
   // array restructring interview quetions.
   const[NewWindow]= await Promise.all(
      [
          //  new tab mate wait kre che
         contex.waitForEvent('page'), /*multiple array hoi to coma karvu*/
         page.locator('button', {hasText:'New Tab'}).click()
      ]);

//  upar na banne promise return kre che atle ene ek variable ma lidho
 
     
  console.log(await NewWindow.title());
  console.log(NewWindow.url());
  await expect(NewWindow).toHaveURL("https://playwright.dev/");
  await page.waitForTimeout(5000);
  await NewWindow.close();
  
   await page.waitForTimeout(5000);
});


// test("Verify New Window", async({browser})=>
// {
//    // browser use kriye ne to pahela browser, contex, and pachi page ave
//    const contex = await browser.newContext();
//    const page = await contex.newPage();

//    await page.goto("https://sdetqa.vercel.app/autoplay");
//    const logo= page.locator(".logo i").nth(0);
//    await expect(logo).toBeVisible();
    
   
//    // aa ek method che aa evu k che argument array le che and returen array kre che 
//    const[NewWindow]= await Promise.all(
//       [
//           //
//   new tab mate wait kre che
//          contex.waitForEvent('page'), /*multiple array hoi to coma karvu*/
//          page.locator('button', {hasText:'New Window'}).click()
//       ]);

// //  upar na banne promise return kre che atle ene ek variable ma lidho
 
     
//   console.log(await NewWindow.title());
//    await page.waitForTimeout(5000);
// });
// jyare nava page nava window open kriye tyare context ne wait karvo padse waotfprtme out page ne
// npm install fs
// https://datatables.net/examples/core/basic_init/zero_configuration.html