import {test,expect} from "@playwright/test";

//playwritehook
test.beforeEach(async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/filters_practice");
    const heading = page.getByRole('heading'{name:'paywrite fillter tab'});
    await expect(heading).toBeVisible();
});
test.beforeAll


test.afterEach(async({page})=>
{
   page.close();
});
// test("verify add to cart for prodcut 2",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading'{name:'paywrite fillter tab'});
//     await expect(heading).toBeVisible();
// //    3. locate "product 2"
//      const listproduct = page.getByRole("listitem").filter({hasText:'Product 2'});       
// //    3 find "add to cart" button   
//      const button = listproduct.getByRole('button', {name:'Add to cart'});  
//      await expect(button).toBeVisible();
// }) ;

// upar and banne same j che but ama hasnottext use karyu che atle jema product 2 nathi e e aavse means product 1 avswe
// test("verify add to cart for prodcut 1",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'paywrite fillter tab'});
//     await expect(heading).toBeVisible();
// //    3. locate "product 2"
//      const listproduct = page.getByRole("listitem").filter({hasNotText:'Product 2'});    
// //    4 find "add to cart" button   
//      const button = listproduct.getByRole('button', {name:'Add to cart'});  
//      await expect(button).toBeVisible();
// }) ;


// test("Count items not having out of stock",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
//     await expect(heading).toBeVisible();
// //    3. Go to product list
//      const instock = page.locator(".card").nth(1).getByRole("listitem").filter({hasNotText:'Out of stock'});    
// //    4 find "add to cart" button    
//      console.log(await instock.count());  
//      await expect(instock).toHaveCount(3);
//      // pata hi nahi he kitane count he
//      // await expect(instock).toHaveCount((await instock.count()));// variable vagar
//      let countinstock =  instock.count();
//      await expect(instock).toHaveCount(await countinstock);
// });

// test("Count all element with testid",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
//     await expect(heading).toBeVisible();
//     const appletext = page.getByTestId("apple");
//     await expect(appletext).toBeVisible();
// });

// test("Verify element using data-testid",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
//     await expect(heading).toBeVisible();
//     const countdata = page.locator('[data-testid]');
//     console.log(await countdata.count());
//     console.log(await countdata.nth(3).innerText());
//     console.log(await countdata.first().innerText());
//     console.log(await countdata.last().innerText());
    
//     // loop
//     for(let i = 0; await countdata.count();i++)
//     {
//         console.log(await countdata.nth(i).innerHTML());
        
//     }
    
// //     const appletxt = page.getByTestId("apple");
// //     await expect(appletxt).toBeVisible();
// });

//changing for fillter
// test("Find say good buy button",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
//     await expect(heading).toBeVisible();
//     const goodbuy = page.getByRole('listitem')
//         .filter({hasText : 'John'})
//         .getByRole('button', {name:'Say goodbye'});
//     await expect(goodbuy).toBeVisible();
//     await expect(goodbuy).toHaveText('Say goodbye');
// });

// test("Find suscribe button",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
//     await expect(heading).toBeVisible();
//     const subbutton = page.getByRole("button").and(page.getByTitle('Subscribe',{exact : true}));
//     console.log(await subbutton.count());
    
//     await expect(subbutton.first()).toBeVisible();
//     await expect(subbutton.last()).toContainText('Subscribe');
//     expect(subbutton).toHaveCount(2);
// });

// test("Find details button",async({page})=>
// {
// //    1. open the page
//    await page.goto("https://sdetqa.vercel.app/filters_practice");
//     //   2.verify you are on correct page by checking playwrite fillter tab
//     const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
//     await expect(heading).toBeVisible();
//     const detailbutton = page.getByRole('listitem')
//          .filter({hasText:'done'})
//          .getByRole('button', {name:'details'});
//          await expect(detailbutton).toHaveCount(2);
// });

test("Find instock button",async({page})=>
{
//    1. open the page
   await page.goto("https://sdetqa.vercel.app/filters_practice");
    //   2.verify you are on correct page by checking playwrite fillter tab
    const heading = page.getByRole('heading',{name:'🧪 Playwright · filter lab'});
    await expect(heading).toBeVisible();
    const instock = page.getByRole('listitem')
        .filter({hasText:'In stock'});
    const outstock = page.getByRole('listitem')
        .filter({hasText : 'Out of stock'});
       await expect(instock).toHaveCount(3);
       await expect(outstock).toHaveCount(2);

});