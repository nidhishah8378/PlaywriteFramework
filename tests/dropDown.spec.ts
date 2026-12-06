import {test,expect} from "@playwright/test";
const pageUrl = "https://sdetqa.vercel.app/autoplay";
test.describe("Data Entry Form",()=>{
    test.beforeEach(async({page})=>{
        await page.goto(pageUrl);
        await expect(page.getByText("AutoPlay")).toBeVisible();
    });
    test.afterEach(async({page})=>{
        await page.close();    
    });
    // test('Single DropDown Selection',async({page})=>{
    //     const countrySelect=page.locator("#country");
    //     await expect(countrySelect).toBeVisible();
    //     //Default selection India
    //     await expect(countrySelect).toHaveValue('india');
    //     //Now select USA
    //     countrySelect.selectOption({label:'USA'});
    //     await expect(countrySelect).toHaveValue('usa');
    //     await page.waitForTimeout(3000);
    //     countrySelect.selectOption({value:'uk'});
    //     await expect(countrySelect).toHaveValue('uk');
    //     await page.waitForTimeout(3000);
    //     countrySelect.selectOption({index:3});
    //     await expect(countrySelect).toHaveValue('germany');
    //     await page.waitForTimeout(3000);
    //     countrySelect.selectOption({index:4,label:'France'});
    //     await expect(countrySelect).toHaveValue('france');
    //     await page.waitForTimeout(3000);
    //     const countCountry=countrySelect.locator('option');
    //     console.log(await countCountry.count());
    //     console.log(await countCountry.allTextContents());
    //     const allElements = await countCountry.allTextContents();
    //     expect(allElements).toContain('Germany');
    //     for (let ele of allElements)
    //     {
    //         console.log(ele);
    //     }
    // });
    // test('Multi Select DropDown ',async({page})=>{
    //     const colorSelect=page.locator("#colors");
    //     await expect(colorSelect).toBeVisible();
    //     await expect(colorSelect).toHaveValue('blue');
    //    // colorSelect.selectOption([{index:2},{index:3}]);
    //    // colorSelect.selectOption([{value:'red'},{value:'green'}]);
    //     colorSelect.selectOption([{label:'Red'},{label:'Yellow'}])
    //     await page.waitForTimeout(3000);
    //     await expect(colorSelect).toHaveValues(['red','yellow'])
    // })
    test('Select DropDown sorting',async({page})=>{
        // const colorSelect=page.locator("#colors option");
        // const colorValues= await colorSelect.allTextContents();
        // console.log(colorValues);
        // const soertedArray=[...colorValues].sort();//(spread operator)
        // console.log(colorValues);
        // console.log(soertedArray);
        // expect(colorValues).toEqual(soertedArray);
        const fruitSelect=page.locator("#sorted option");
        const fruitValues= await fruitSelect.allTextContents();
        console.log(fruitSelect);
        const sortedArray=[...fruitValues].sort();//(spread operator)
        console.log(fruitValues);
        console.log(sortedArray);
        expect(fruitValues).toEqual(sortedArray);
    })
})