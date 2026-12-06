import test, { chromium, expect, firefox, webkit } from "@playwright/test";

test('verify autoplay visible',async ({})=>
{
   const browser = await chromium.launch();
   const contex1 = await browser.newContext();
   const contex2 = await browser.newContext();
   const page1 =await contex1.newPage();
   const page2 =await contex2.newPage();
   await page1.goto("https://www.saucedemo.com/");
   const user = page1.locator('#user-name');
   const password =page1.locator('#password');
   const login1 =page1.locator('#login-button');
   await user.fill('standard_user');
   await password.fill('secret_sauce');
   await login1.click();
   await expect(page1.locator('.app_logo')).toHaveText('Swag Labs');
   await page2.goto("https://www.saucedemo.com/");
   const user1 = page2.locator('#user-name');
   const password1 =page2.locator('#password');
   const login2 =page2.locator('#login-button');
   await user1.fill('visual_user');
   await password1.fill('secret_sauce');
   await login2.click();
   await expect(page2.locator('.app_logo')).toHaveText('Swag Labs');
   await page1.waitForTimeout(5000);
   await page2.waitForTimeout(5000);
});