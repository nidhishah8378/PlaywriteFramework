/*
    open webpage ->before all

    login ->before every
    cart

    payment

    close->afterEach

    beforeAll() ->openWebpage

    beforeEach() ->Login
        test -> cart()
    afterEach()->close the webpage

    beforeEach() ->Login
        test -> payment()
     afterEach()->close the webpage

     afterAll()
*/
import {test,expect} from "@playwright/test";
import { log } from "node:console";
test.describe("saucedemo",async()=>{
    const url = "https://www.saucedemo.com";

    test.beforeAll("Open the webpag",async({})=>{
        console.log("BeforeAll Only One Time");
    })

    test.beforeEach("Verify Login",async({page})=>{
        await page.goto(url);
        const userName=page.locator("#user-name");
        await userName.fill("standard_user");
        const password=page.locator("#password");
        await password.fill("secret_sauce");
        const loginButton = page.locator("#login-button");
        await loginButton.click();
        await page.waitForTimeout(3000);
    })
    
    //TestCase1
    test("Verify Product Label",async({page})=>{
        const productLabel = page.locator(".title");
        await expect(productLabel).toBeVisible()
    })

    //Test Case2
    test("Verify Product Inventory",async({page})=>{
        const items = page.locator(".inventory_item_name");
        await expect(items).toHaveCount(6);
    })

    //Test Case3
    test("Verify Kart Icon",async({page})=>{
        const shoppingCart = page.locator(".shopping_cart_link");
        await expect(shoppingCart).toBeVisible();
    })

    test.afterEach("Verify Logout",async({page})=>{
        const burgerMenu = page.locator("#react-burger-menu-btn");
        await burgerMenu.click();

        const logOut = page.locator("#logout_sidebar_link");
        await logOut.click();
        page.close();
    })

    test.afterAll("Close the page",async({})=>{
        console.log("AfterAll Only One Time");
    })

})

