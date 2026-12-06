import {test,expect} from "@playwright/test";
import fs from 'fs';
import * as XLSX from 'xlsx';

const excelPath = "C:\\VCCodeAugBatch\\tests\\MayBatch\\storage\\Book1.xlsx";
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const loginData:any=XLSX.utils.sheet_to_json(worksheet);
console.log(loginData);

test.describe("Login Functionality test ",()=>{ 
for(const {username,password,validity} of loginData)
{
test(`Login test for ${username}` ,async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator("#Email").fill(username);
    await page.locator("#Password").fill(password);
    await page.locator("input.button-1.login-button").click();
    await page.waitForTimeout(3000);
    if(validity ==='valid')
    {
        await expect(page.locator(".account").nth(0)).toBeVisible();
    }
    else
    {
        await expect(page.locator(".validation-summary-errors")).toBeVisible();
    }
});
};
});