import test, { expect } from "@playwright/test";

// test('SollIntoViewIfNeeded',async({page})=>
// {
//     await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");  
//     const indiaflag = page.getByAltText('Flag of India');
//     await indiaflag.scrollIntoViewIfNeeded();
//     await expect(indiaflag).toBeVisible();
//     await page.waitForTimeout(5000);

// });

// test('horizonatal and verticle',async({page})=>
// {
//     await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");  
//     await page.evaluate(()=>window.scrollTo(0,2000));
//     await page.waitForTimeout(5000);
// });
// test('go to bottom of page',async({page})=>
// {
//     await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");  
//     await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
//     await page.waitForTimeout(5000);
// });

// test('go to top of page',async({page})=>
// {
//     await page.goto("https://www.worldometers.info/geography/flags-of-the-world/");  
//     await page.evaluate(()=>window.scrollTo(0,0));
//     await page.waitForTimeout(5000);
// });

// test('Lasy loading',async({page})=>
// {
//     await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500");  
//     let prvheight = 0;
//     while(true)
//     {
//     await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); 
//      await page.waitForTimeout(2000);
//      const currentheight= await page.evaluate(()=>{return document.body.scrollHeight});
//      console.log("ph", prvheight);
//      console.log("ch",currentheight);
     
     
//      if(prvheight==currentheight)
//      {
//         break;
//      }
//      else
//      {
//         prvheight=currentheight;
//      }
        
//     }
//     console.log("you reched end of page");
    
// });

test('Scrooling infinite',async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/autoplay");  
await page.goto("https://sdetqa.vercel.app/autoplay");

    const list = page.locator("select").nth(3);

    let prvheight = 0;

    while (true) {

        await list.evaluate((element) => {
            element.scrollTop = element.scrollHeight;
        });

        await page.waitForTimeout(1000);

        const currentheight = await list.evaluate((element) => {
            return element.scrollHeight;
        });

        console.log("ph", prvheight);
        console.log("ch", currentheight);

        if (prvheight == currentheight) {
            break;
        } else {
            prvheight = currentheight;
        }
    }

    console.log("You reached end of list");

    
});