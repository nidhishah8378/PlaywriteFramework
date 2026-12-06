import {test, expect, Locator,Page} from "@playwright/test";
test("Nomal Data Picker",async ({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay');

    const dateInput = page.locator("#datepicker2");
    await expect(dateInput).toBeVisible();

    //Approach1:Direct input
    /*await dateInput.fill("08/12/2025");
    await page.waitForTimeout(5000);*/

    //Approach2: Select date from calender by clicking it
    await dateInput.click();

    const targetYear="2027";
    const targetMonth="May";
    const targetDay="31";

    await selectDate(page,targetYear,targetMonth,targetDay);
    await expect(dateInput).toHaveValue("31/05/2027");
    await page.waitForTimeout(5000);

})

async function selectDate(page:Page,targetYear:string,targetMonth:string,targetDay:string)
{
    const monthDropDown = page.locator("select.ui-datepicker-month");
    await monthDropDown.selectOption({label:targetMonth});

    //await page.waitForTimeout()

    const yearDropDown = page.locator("select.ui-datepicker-year");
    await yearDropDown.selectOption({label:targetYear});

    const allDates =await page.locator("table.ui-datepicker-calendar a").all();

    for(let date of allDates)
    {
        const dateText = await date.innerText();
        if(dateText=== targetDay)
        {
            await date.click();
            break;
        }
    }

    //await page.locator("table.ui-datepicker-calendar a",{hasText:targetDay}).first().click();

}

