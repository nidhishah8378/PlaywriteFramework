import {expect, test} from '@playwright/test';
import { SignUpPage } from './Pages/Sign-up';
import {loginpage } from "./Pages/Login-page";
import {homepage} from './Pages/homepage';
import { CartPage } from './Pages/cart';

// serial no use one by one execute karse test cases.
test.describe.serial("DemoBlaze Test",()=>{
    test.beforeEach(async({page})=>{
       await page.goto("https://www.demoblaze.com/")
    })
   //  test.afterEach(async({page})=>{
   //     await page.close();
   //  })
   //  test("Sign up page test",async({page})=>{
   //      const signUpPage = new SignUpPage(page);
   //      const alertMessage= await signUpPage.signUp("testing0001","testing00000");
   //       expect(alertMessage).toContain("This user already exist.");
   //  })
   //   test("login test page",async({page})=>{
   //          const loginPage= new loginpage(page);
   //          // await loginPage.login("testingpw1699","testingpw169");
   //          await loginPage.navigateloginlink();
   //          await loginPage.fillusernameinput("nidhi1233");
   //          await loginPage.fillpasswordinput("nidhi1234");
   //          await loginPage.submitlogin();

   //          // const validuser= page.locator("#nameofuser");
   //          // await expect(validuser).toContainText('Welcome testingpw1699');
   //    })
// test("Home page", async ({ page }) => {

//     const loginfirst = new loginpage(page);

//     await loginfirst.login("nidhi1233", "nidhi1234");

//     const hp = new homepage(page);

//     const alret = await hp.addproducttocart("Nexus 6");

//     expect(alret).toContain("Product added.");

//     await hp.navigattolink();

//     const cart = new CartPage(page);

//     await cart.waitForCartLoad();
//     await cart.isProductInCart("Nexus 6");
//     if(await cart.isProductInCart("Nexus 60"))
//     {
//           console.log("product in cart");
          
//     } 
//     else
//     {
//         console.log("product is not in cart");
        
//     }
//     await page.waitForTimeout(5000);
// });

test("cart page",async({page})=>
{
    const loginfirst = new loginpage(page);

    await loginfirst.login("nidhi1233", "nidhi1234");

    const hp = new homepage(page);

    const alret = await hp.addproducttocart("Nexus 6");

    expect(alret).toContain("Product added.");

    await hp.navigattolink();

    const cart = new CartPage(page);

    await cart.waitForCartLoad();

    if(await cart.isProductInCart("Nexus 6"))
    {
          console.log("product in cart");
          
    } 
    else
    {
        console.log("product is not in cart");
        
    }
    await cart.delectecart("Nexus 6");

     await cart.waitForCartLoad();

    if(await cart.isProductInCart("Nexus 6"))
    {
          console.log("product in cart");
          
    } 
    else
    {
        console.log("product is not in cart");
        
    }
    await page.waitForTimeout(5000);
})

});

