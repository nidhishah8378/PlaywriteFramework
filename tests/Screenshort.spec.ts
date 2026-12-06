
import { test,expect } from '@playwright/test';
// //1. ViewPort
// test("Screen Shot View Post",async ({ page }) => {
//   await page.goto('https://www.google.com/');
//   //await page.goto('https://sdetqa.vercel.app/autoplay');
//    await page.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\viewport.png'});
// });
//2. Full Page
// test("Screen Shot View Post",async ({ page }) => {
//  // await page.goto('https://www.google.com/');
//   await page.goto('https://sdetqa.vercel.app/autoplay');
//    await page.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\fullpage.png',fullPage:true});
// });
// // //3. .jpeg format Page
// // test("Screen Shot View Post",async ({ page }) => {
// //  // await page.goto('https://www.google.com/');
// //   await page.goto('https://sdetqa.vercel.app/autoplay');
// //    await page.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\jpegformat.jpeg',
// //     fullPage:true,
// //     type:'jpeg',
// //     quality:70});
// // });
// //3. Specific area of page
// test("Screen Shot View Post",async ({ page }) => {
//  // await page.goto('https://www.google.com/');
//   await page.goto('https://sdetqa.vercel.app/autoplay');
//    await page.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\specArea.png',
//     clip:{
//         x:100,
//         y:100,
//         width:500,
//         height:500
//     }});
// });
//3. Specific element of page
// test("Screen Shot View Post",async ({ page }) => {
// //await page.goto('https://www.google.com/');
//  await page.goto('https://sdetqa.vercel.app/autoplay');
//  const logo = page.locator(".navbar").nth(0);
//    await logo.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\logo.png'});
// });
// //4. 
// test("Screen Shot View Post",async ({ page }) => {
// //await page.goto('https://www.google.com/');
//  await page.goto('https://sdetqa.vercel.app/autoplay');
//  //const logo = page.locator(".navbar").nth(0);
//  await page.evaluate(()=>window.scrollBy(0,600));
//    await page.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\scrolling.png'});
// });
// //4. 
// test("Screen Shot View Post",async ({ page }) => {
// //await page.goto('https://www.google.com/');
//  await page.goto('https://sdetqa.vercel.app/autoplay');
//  const email = page.locator("#email");
//  await email.fill("Tesing@gmail.com");
//  //await page.evaluate(()=>window.scrollBy(0,600));
//    await page.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\mask.png',
//     mask:[email]
//    });
// });
//8. timestamp
// test('TimeStamp Screenshot', async ({ page },testInfo) => {
//     await page.goto('https://www.google.com/');
//     const search=page.locator("//textarea[@name='q']");
//     const now = new Date();
//     const date = String(now.getFullYear())+String(now.getMonth()+1)+String(now.getDate());
//     const time = String(now.getHours())+String(now.getMinutes())+String(now.getSeconds());
//     console.log(date);
//     //const dateTime = time.toISOString();
//     //console.log(time.toISOString());
//     await search.fill("Testing");
//     await page.screenshot({path: `E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\'${testInfo.title}_${date}_${time}.png`
//     })
// })


// assignment

test("Screen Shot View Post",async ({ page }) => {
await page.goto('https://www.google.com/');
//  await page.goto('https://sdetqa.vercel.app/autoplay');
    const logo = page.locator('ntp-app ntp-logo#logo');
    await expect(logo).toBeVisible();
   await logo.screenshot({path:'E:\\nidhi-shah-auto\\playwrite-start\\ScreenShotAug\\logo.png'});
});