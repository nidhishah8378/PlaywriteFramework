// // PageAssertion
// toHaveTitle()
// toHaveURL()
// not.toHaveTitle()
// not. toHaveURL ()
// Visibility Assertion
// toBeVisible()
// not. toBeVisible()
// toBeHidden()
// not. toBeHidden()
// state Assertion
// toBeChecked()
// not. toBeChecked()
// toBeDisbale()
// toBeEditable()
// toBeEnabled();
// tobeFocused();
// Text Assertion
// toContainText()
// toHaveText()
// toHaveValue()
// toHaveValues()
// Attribute Assertion
// toHaveAttribute()
// toHaveClass()
// toContainClass()
// toHaveId()
// count Assertion
// count()
// Role Assertion
// toHaveRole()

import {test,expect} from "@playwright/test";
//     page.goto("https://demowebshop.tricentis.com/");
//     await expect.soft(page).toHaveTitle("Demo Web Shop2");
//     await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com1/");
//     await expect.soft(page.getByAltText("Tricentis Demo Web Shop1")).toBeVisible();
//     console.log("Testing Assertion");
//     await page.waitForTimeout(5000);
//  })

//   test("Heard Assert",async({page})=>{
//     page.goto("https://demowebshop.tricentis.com/");
//     await expect(page).toHaveTitle("Demo Web Shop2");
//     await expect(page).toHaveURL("https://demowebshop.tricentis.com1/");
//     await expect(page.getByAltText("Tricentis Demo Web Shop1")).toBeVisible();
//     console.log("Testing Assertion");
//     await page.waitForTimeout(5000);
//  })

//   test("Heard Assert",async({page})=>{
//     page.goto("https://demowebshop.tricentis.com/");
//     await expect(page).toHaveTitle("Demo Web Shop2");
//     await expect(page).toHaveURL("https://demowebshop.tricentis.com1/");
//     await expect(page.getByAltText("Tricentis Demo Web Shop1")).toBeVisible();
//     console.log("Testing Assertion");
//     await page.waitForTimeout(5000);
//  })
  test("Auto wait",async({page})=>{
    page.goto("https://demowebshop.tricentis.com/",{timeout:5000});
    await expect(page).toHaveTitle("Demo Web Shop",{timeout:3000});
    await page.waitForTimeout(5000);
 })
//  expect.soft(page)
// expect(page)



