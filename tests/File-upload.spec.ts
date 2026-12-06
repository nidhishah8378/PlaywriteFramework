import test, { chromium, expect, firefox, webkit } from "@playwright/test";

// test('Verify single file',async ({page})=>
// { 
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const sigalfile = page.locator("#singleFileInput");
//     const buttton = page.getByRole('button',{name:'Upload Single File'});
//     const mmessage = page.locator("#singleFileStatus");
//     await sigalfile.setInputFiles("C:\\Users\\Ajay Patel\\Downloads\\images.jpg");
//     await buttton.click();
//     await expect(mmessage).toBeVisible()
//     await expect(mmessage).toContainText("Single file selected");
//     await page.waitForTimeout(5000);
// });

test('Verify multiple file',async ({page})=>
{ 
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const sigalfile = page.locator("#multipleFilesInput");
    const buttton = page.getByRole('button',{name:'Upload Multiple Files'});
    const mmessage = page.locator("#multipleFilesStatus");
    await sigalfile.setInputFiles(["C:\\Users\\Ajay Patel\\Downloads\\images.jpg","C:\\Users\\Ajay Patel\\Downloads\\ipda.png"]);
    await buttton.click();
    await expect(mmessage).toBeVisible()
    await expect(mmessage).toContainText("Multiple files selected");
    await page.waitForTimeout(5000);
});