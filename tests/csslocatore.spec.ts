import {test,expect} from "@playwright/test";

test.beforeEach(async({page})=>
{
    await page.goto("https://demowebshop.tricentis.com/");
    const logo = page.locator("[alt ='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();
});

test.afterEach(async({page})=>
{
   page.close();
});
//test case
// test("verify search functionality",async({page})=>
// {
//    // const searchbox = page.locator("#small-searchterms");// only id thi serach karyu
//    // const searchbox = page.locator('.ui-autocomplete-input[id="small-searchterms"]');// class+ attribute
//    // content * represent hota he
//    const searchbox = page.locator("[id*='searchterms'][name='q']");
//    searchbox.fill("14.1-inch Laptop");
//    await page.locator("[value='Search']").click();
//    await expect (page.locator(".product-title>a")).toHaveText("14.1-inch Laptop");
// });

// start with find karvu hoi to
// ex:- [src^='/Themes'];
// end with
// ex:- [src$='/logo.png'];

// div.information li
test("verify search functionality",async({page})=>
{
   const clickabout = page.locator("div.information li a");
   for(let i=0;i<await clickabout.count();i++)
   {
      if(await clickabout.nth(i).innerText()==='About us')
      {
         console.log(await clickabout.nth(i).innerText());
         await clickabout.nth(i).click();
         await expect(page.locator('.page-title h1')).toHaveText('    About Us');
         break;
      }
      console.log(await clickabout.nth(i).innerHTML());
      
   }
})
