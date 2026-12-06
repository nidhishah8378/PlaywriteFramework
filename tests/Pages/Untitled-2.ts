import { test, expect } from "@playwright/test";

test("Validate the popupBox",async({page})=>

{

  await page.goto("https://qaautomationlabs.com/testing/window-popup-modal.php ");

  await page.getByRole('button',{name:'Info Modal Popup'}).click();

 await expect(page.getByRole('button',{name:'Info Modal Popup'})).toBeVisible();

  await page.waitForTimeout(3000);

    const successpopupBox = page.locator("#modal-info");

    await expect(successpopupBox).toBeVisible();

   await expect(successpopupBox.getByRole('heading',{name:'Info Modal Popup'})).toBeVisible();

    expect(successpopupBox.getByText('close').click());

 await expect(successpopupBox).toBeHidden();

        await page.waitForTimeout(5000);

})
+