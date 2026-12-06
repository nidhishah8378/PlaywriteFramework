import test, { chromium, expect, firefox, webkit } from "@playwright/test";
import { log } from "console";
import { promises } from "dns";
import fs from 'fs';


// test('Verify single file',async ({page})=>
// { 
//      await page.goto("https://sdetqa.vercel.app/autoplay");
//      const [download] = await Promise.all(
//           [
//                 page.waitForEvent('download'),
//                 page.getByRole('button',{name:'Download File'}).click()
//           ]);
//       expect(download.suggestedFilename()).toContain("sample.txt");
//       const downloadfile ="C:\\Users\\Ajay Patel\\Downloads\\sample.txt";

//       if(fs.existsSync(downloadfile))
//       {
//           console.log('File Exists');
          
//           fs.unlinkSync(downloadfile);
//       }

//       download.saveAs(downloadfile);
//       await page.waitForTimeout(5000);
// });

// view pdf code after click download file button

test('Verify single file',async ({browser})=>
{ 
     const contex = await browser.newContext();
     const page = await contex.newPage();

     await page.goto("https://sdetqa.vercel.app/autoplay");
     const [pdf] = await Promise.all(
          [
                contex.waitForEvent('page'),
                page.getByRole('button',{name:'Open PDF'}).click()
          ]);
      expect(pdf.url()).toContain("dummy.pdf");
      await page.waitForTimeout(5000);
});