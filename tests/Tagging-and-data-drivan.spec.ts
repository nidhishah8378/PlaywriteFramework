import {test,expect} from "@playwright/test";

//1. Approach for tagging in test description
//2. Approach with {tag}
 test("Google Title Verification",{tag:"@sanity"},async({page})=>
    {
        await page.goto("https://www.google.com/");
        await expect(page).toHaveTitle("Google");
    })

    test("Google Url Verification",{tag:"@regression"},async({page})=>
    {
        await page.goto("https://www.google.com/");
        await expect(page).toHaveURL("https://www.google.com/");
    })

    test("Google to have Store",{tag:['@sanity','@regression']},async({page})=>
    {
        await page.goto("https://www.google.com/");
        const storeLink = page.getByText("Store",{exact:true});
        await expect(storeLink).toBeVisible();
        await storeLink.click();
    })

    test("Store to have popular @regression",async({page})=>
    {
        await page.goto("https://www.google.com/");
        const storeLink = page.getByText("Store",{exact:true});
        await expect(storeLink).toBeVisible();
        await storeLink.click();
        const popular = page.getByText("Popular on the Google Store.",{exact:true});
        await expect(popular).toBeVisible();
    })

 



