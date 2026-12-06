import test, {expect,Page,Locator } from "@playwright/test";

test.beforeEach(async ({page})=>
{
   await page.goto("https://sdetqa.vercel.app/autoplay");
    //  await page.waitForTimeout(5000);
    //  await page.close();
});
//function currnet moth ne fatch karva use thai function banavyu
// async function selectDate(page: Page, targetyear: string, targmonth: string, targetday: string, isfuture?: boolean)
// {
//    while(true)
//    { 
//     const curentmonth = await page.locator(".ui-datepicker-month").innerText();
//     const currentyear = await page.locator(".ui-datepicker-year").innerText();

//     if(curentmonth === targmonth && currentyear === targetyear)
//     {
//        break;
//     }

//     if(isfuture)
//     {
//         await page.locator(".ui-datepicker-next").click();
//         await page.waitForTimeout(2000);
//     }
//     else
//     {
//         await page.locator(".ui-datepicker-prev").click();
//         await page.waitForTimeout(2000);
//     }
//    }

//    await page.locator(".ui-datepicker-calendar td", { hasText: targetday }).first().click();
// }

// test('Verfy date piker', async ({ page }) =>
// {
//     const date = page.locator('#datepicker1');
//     await expect(date).toBeVisible();
//     await expect(date).toBeEnabled();

//     await date.click();

//     const targetyear = "2026";
//     const targetmoth = "July";
//     const targetday = "15";

//     await selectDate(page, targetyear, targetmoth, targetday, false);

//     await page.waitForTimeout(5000);
// });

// test('Verify date rage',async({page})=>
// {

//   const raange = page.getByRole('heading',{name:' Date Range Selector'});
//   await expect(raange).toBeVisible();
//   const startdate = page.locator('#start-date');
//   const enddate = page.locator('#end-date');
//   await expect(startdate).toBeVisible();
//   await expect(startdate).toBeEnabled();
//   await expect(enddate).toBeVisible();
//   await expect(enddate).toBeEnabled();
//   await startdate.fill('2026-10-12');
//   await enddate.fill('2026-10-14');
//   const button =page.locator('[onclick="calculateRange()"]');
//   await button.click();
//   await page.waitForTimeout(5000);
    
// })

//  async function selectDate(page: Page, targetyear: string, targmonth: string, targetday: string)
// {
// const curentmonth = await page.locator('select.ui-datepicker-month');
// await curentmonth.selectOption({ label: targmonth });

//     const currentyear = await page.locator("select.ui-datepicker-year");
//     await currentyear.selectOption({label:targetyear});

//     const dates = await page.locator(".ui-datepicker-calendar td").all();
   
//    await page.locator(".ui-datepicker-calendar td", { hasText: targetday }).first().click();
// }   

// test('Verfy date piker', async ({ page }) =>
// {
//     const date = page.locator('#datepicker2');
//     await expect(date).toBeVisible();
//     await expect(date).toBeEnabled();

//     await date.click();

//     const targetyear = "2026";
//     const targetmoth = "July";
//     const targetday = "15";

//     await selectDate(page, targetyear, targetmoth, targetday);

//     await page.waitForTimeout(5000);
// });



async function selectDate(page: Page, targetyear: string, targmonth: string, targetday: string)
{
    const curentmonth = page.locator('select.ui-datepicker-month');
    await curentmonth.selectOption({ label: targmonth });

    const currentyear = page.locator('select.ui-datepicker-year');
    await currentyear.selectOption({ label: targetyear });

    await page.locator('.ui-datepicker-calendar td a', {
        hasText: new RegExp(`^${targetday}$`)
    }).click();
}

test('Verify date picker', async ({ page }) =>
{
    const date = page.locator('#datepicker2');

    await expect(date).toBeVisible();
    await expect(date).toBeEnabled();

    await date.click();

    const targetyear = '2026';
    const targmonth = 'Jul';
    const targetday = '15';

    await selectDate(page, targetyear, targmonth, targetday);

    await expect(date).toHaveValue('15/07/2026');
     await page.waitForTimeout(5000);
});
