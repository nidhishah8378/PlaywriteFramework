import {test,expect} from "@playwright/test"; //expect:- meaning expected and actual result match karva mate

test("first test",async({page})=>
{
   await page.goto("https://www.google.com/");
   await page.waitForTimeout(5000);
   await page.close(); 

});

test("second test",async({page})=>
{
   await page.goto("https://www.flipkart.com/");
   await page.waitForTimeout(5000);// wait inbuld method he playwrit ki wait lkahvu jaruri nathi
   await page.close(); 
});
// test("third test",()=>{
           
// });