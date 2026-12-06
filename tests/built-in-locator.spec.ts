import { test, expect } from '@playwright/test';
// get by text use page ma visible text content ne math karva mate thai che 
// use this locator to find the Element with tag like div,span,p,etc

// test("Verify that we are on Playwright Locators page", async({page})=>
// {
//    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
//    let title :string = await page.title();
//    console.log(title);
//    await expect(title).toEqual("Playwright Locators Demo");// true return karga
//    const locatore = page.getByText("You can practice using various Playwright locators on this page.");
//    await expect(locatore).toBeVisible();
//    const list = page.getByText("List item 1");
//    await expect(list).toBeVisible();
//    const special = page.getByText("Special: Unique text identifier");
//    expect(special).toContainText("Unique text");
//    await page.waitForTimeout(5000);
//    await page.close();
// })

// getbyrole()
// find the element by role with acceseble name 
// Button,checkbox,haeding,link Etc...

// 1.open the web page
// 2. verify the title
// 3.verify the heading is present on top of web page or not

//  test("Verify that we are on Playwright Locators page", async({page})=>
// {
//    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
//    let title :string = await page.title();
//    console.log(title);
//    await expect(title).toEqual("Playwright Locators Demo");
//    const playwrightheading = page.getByRole('heading',{name:'Playwright Locators'});
//    await expect(playwrightheading).toHaveText('Playwright Locators');
//    const listitems = page.getByRole('listitem');
//    const linkpage = listitems.getByRole('link', {name: 'Products'});
//    await expect(linkpage).toBeVisible();
//    const terms = page.getByRole('checkbox',{name:'Accept terms'});
//    await terms.click();
//    const textfill = page.getByRole('textbox',{name:'Username:'});
//    await textfill.fill('Nidhi shah');
//    await page.waitForTimeout(5000);
//    await page.close();
// })

// 3. getbylable(); - when we want to find element using the lable 
// lablefind karva use thai
//  / 1.open the web page
// 2. verify the title
// 3.verify the heading is present on top of web page or not
// enter value in email address:    

test("Verify that we are on Playwright Locators page", async({page})=>
{
   await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
   // let title :string = await page.title();
   // console.log(title);
   // await expect(title).toEqual("Playwright Locators Demo");
   // const playwrightheading = page.getByRole('heading',{name:'Playwright Locators'});
   // await expect(playwrightheading).toHaveText('Playwright Locators');
   // const email = page.getByLabel('Email Address:');
   // await email.fill('nidhi@gmail.com');
   // const standradradio = page.getByLabel('Standard');
   // await standradradio.click();
   // placeholder
   // const place = page.getByPlaceholder('Enter your full name');
   // await place.fill('Nidhi');
   // const search = page.getByPlaceholder('Search products...');
   // await expect(search).toBeVisible();
   // // logo image
   // const alt = page.getByAltText("logo image");
   // await expect(alt).toBeVisible();
   // title
   const title1 = page.getByTitle('HyperText Markup Language');
   await expect(title1).toBeVisible();
   const linkitems1 = page.getByRole("listitem");
   const home = linkitems1.getByTitle('Home page link');
   await home.click();
   // test id
   const id = page.getByTestId('profile-email');
   await expect(id).toContainText('john.doe');
   await page.waitForTimeout(5000);
   await page.close();
});