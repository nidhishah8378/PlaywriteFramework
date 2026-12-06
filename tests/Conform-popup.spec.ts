import {test,expect} from "@playwright/test";
//  test("Validate Confirm Popup ",async({page})=>
//     {
//        await page.goto("https://practice-automation.com/popups/");
//        const confirmBtn=page.getByRole('button',{name:"Confirm Popup"});
//        page.on('dialog',async(dialog)=>{
//         console.log(dialog.type());
//         console.log(dialog.message());
//         await page.waitForTimeout(5000);
//         dialog.accept();
//        })
//        await confirmBtn.click();
//        await expect(page.getByText("OK it is!")).toBeVisible();
//        await page.waitForTimeout(5000);

// })
test("Validate Confirm Popup ",async({page})=>
    {
       await page.goto("https://practice-automation.com/popups/");
       const confirmBtn=page.getByRole('button',{name:"Prompt Popup"});
       page.on('dialog',async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await page.waitForTimeout(5000);
        dialog.accept("testing prompt");
       })
       await confirmBtn.click();
       await expect(page.getByText("Nice to meet you, testing prompt!")).toBeVisible();
       await page.waitForTimeout(5000);

})
