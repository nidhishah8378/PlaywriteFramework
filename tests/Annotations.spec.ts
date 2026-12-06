/*
5 core types of annotations it is used to control test runner behaviour
1. test.describe() : To group the test cases 
2. test.skip() : Marks the test as irrlevent and stop playwright to execute it
3. test.fail() : It infomrs playwright that the test expected to fail. it test passes then it 
throws error
4. test.fixme() : it bypass the ececution why because 
5. test.only() : focus only on that perticular test and ignoring all other test
6. test.slow() : 30 seconds * 3  = 90 seconds 
7. test.step()
*/
import {test,expect} from "@playwright/test";

    // test("Open the webpag",async({page})=>{
    //     console.log("Test");
    //     const url = "https://www.saucedemo.com";
    //     page.goto(url);
    //     await page.waitForTimeout(5000);
    // })

    //  test.only("Open test1",async({page,browserName})=>{
    //     console.log(browserName);
    //     console.log("Test1");
    //     const url = "https://www.saucedemo.com";
    //     test.skip(browserName ==='webkit')
    //     await page.goto(url);
    //     await page.waitForTimeout(5000);
    // })
    //  test("Open test2",async({page,browserName})=>{
    //      console.log("Test2");
    //     console.log(browserName);
    //     const url = "https://www.saucedemo.com";
    //     await page.goto(url);
    //     expect(await page.title()).toBe("Swag Labs");
    //  })

//      test("slow",async ({page})=>{
//     // test.slow(); // 90 seconds
//     // test.setTimeout(120000); // 120 seconds
//      //normal time out is of 30 seconds
//     //page.setDefaultTimeout(100_000);
//    await page.goto("https://sdetqa.vercel.app/autoplay");
//    const Slider = page.locator("#priceSlider");
//    await Slider.focus();
//    await page.keyboard.press('Home');
//    await page.waitForTimeout(2000);
//   // await page.keyboard.press('End');
//    //await page.waitForTimeout(5000);
//    for(let i=0;i<100;i=i+1)
//    {
//     page.keyboard.press('ArrowRight');
//     await page.waitForTimeout(1000);
//    }
//     //await page.waitForTimeout(100000);
// })

   test("Login test with steps",async({page})=>{
  await test.step("Open the web Page",async()=>{
        await page.goto("https://www.saucedemo.com");
    });

    await test.step("Enter Cradentials",async()=>{
       const userName=page.locator("#user-name");
        await userName.fill("standard_user");
        const password=page.locator("#password");
        await password.fill("secret_sauce");
    });

   await test.step("Click on Login Button",async()=>{
        const loginButton = page.locator("#login-button");
        await loginButton.click();
    });

    await test.step("Verify the product title",async()=>{
        const productLabel = page.locator(".title");
        await expect(productLabel).toBeVisible()
    });   
        
    await test.step("close the page",async()=>{
            await page.close();
        });
        
    })
    
