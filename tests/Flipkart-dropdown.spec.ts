import {test,expect} from "@playwright/test";
const pageUrl = "https://www.flipkart.com/";
test.describe("FipKart",()=>{
    test.beforeEach(async({page})=>{
        await page.goto(pageUrl);
        //const flipkartImg = page.locator()
       // await expect(page.getByText("AutoPlay")).toBeVisible();
       await page.waitForTimeout(5000);
    });
    test.afterEach(async({page})=>{
        await page.close();    
    });
    test("close the popup",async({page})=>{
        const closeButton = page.getByText("✕",{exact:true});
        if(await closeButton.isVisible())
        {
            await closeButton.click();
        }
        await page.waitForTimeout(3000);
        //const searchBox = page.getByPlaceholder('Search for Products, Brands and More');
        const searchBox = page.locator("//input[@name='q']").first();
        await searchBox.fill("smart");
        await page.waitForTimeout(5000);
        const  options = page.locator("ul > li")
        console.log(await options.count());
        expect(await options.count()).toBeGreaterThan(0);
        console.log(await options.nth(5).innerText());
        for(let i=0;i<await options.count();i++)
        {
            //console.log(await options.nth(i).innerText());
            const text = (await options.nth(i).innerText()).trim();
            console.log(text);
            if(text.includes('smart watch'))
            //if(text===('smart watch\nin Smart Watches'))
            {
              console.log("hello");
             console.log(await options.nth(i).innerText());
                await options.nth(i).click();
                await page.waitForTimeout(5000);
                break;
            }
        }

    })
    //test("Enter value in dynamic dropdown",async({page})=>{
        
    // })
})

