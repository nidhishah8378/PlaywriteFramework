 import {test,expect} from "@playwright/test";
 test("Validate the title",async({page})=>
    {
       //1. Validate the title "Web Table with CRUD"
       await page.goto("https://sdetqa.vercel.app/autoplay");
       await page.locator("#PopUp").click();
       await page.waitForTimeout(3000);
       const popupBox= page.locator("#inlinePopup");
       await expect(popupBox).toBeVisible();
       await expect(popupBox.getByRole('heading',{name:'Be always in touch'})).toBeVisible();
       expect(popupBox.getByRole('button',{name:'Yes'}).click());
       await expect(popupBox).toBeHidden();
       await expect(page.getByRole('heading',{name:' Popups'})).toBeVisible();
       await page.waitForTimeout(5000);

    });