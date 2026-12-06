import test, { expect } from "@playwright/test";

test.beforeEach(async ({page})=>
{
   await page.goto("https://sdetqa.vercel.app/autoplay");
    //  await page.waitForTimeout(5000);
    //  await page.close();
});

// test('verify autoplay visible',async ({page})=>
// {
//     const title = page.locator("span.logo");
//     await expect(title).toHaveText("AutoPlay");
//     await expect(page.getByText("AutoPlay")).toBeVisible();
//     await expect(page).toHaveURL(/autoplay/);// match url
// });
// test('Verify Locate Full name field',async({page})=>
// {
//     const fullname = page.getByLabel('Full name');
//     await expect(fullname).toBeVisible();
//     await expect(fullname).toBeEnabled();
//     await expect(fullname).toHaveAttribute('maxlength', '15');
//     await fullname.fill('John Canedy');
//     await page.waitForTimeout(5000);
//     await expect(fullname).toHaveValue('John Canedy');
//     await page.close();
// });

// test('Verify Locate Email field',async({page})=>
// {
//     const email = page.locator('input[id="email"]');
//     expect(email).toBeVisible();
//     email.fill('tester@example.com');
//     await page.waitForTimeout(5000);
//     await expect(email).toHaveValue('tester@example.com');
//     await page.close();
// });
// test('Verify Locate Phone field',async({page})=>
// {
//     const phone = page.getByLabel('Phone');
//     await expect(phone).toBeVisible();
//     await phone.fill('+91 1234567898');
//     await page.waitForTimeout(5000);
//     await expect(phone).toHaveValue('+91 1234567898');
//     await page.close();
// });
// test('Verify Locate Address field',async({page})=>
// {
//     const add = page.getByLabel('Address');
//     await expect(add).toBeVisible();
//     const addtext = 'Ahmedabad, Gujarat\nIndia';
//     await add.fill(addtext);
//     await page.waitForTimeout(5000);
//     await page.close();

// });
// test('Verify Locate Male & Female radio buttons', async({page})=>
// {
//     const male = page.locator('input[id="male"]');
//     await expect(male).toBeVisible();
//     const female = page.locator('input[id="female"]');
//     await expect(female).toBeVisible();
//     await female.check();
//     await expect(female).toBeChecked();
//     await male.check();
//     await expect(male).toBeChecked();
//     await page.waitForTimeout(5000);
//     await page.close();
// });

// test('Verify Select Sun checkbox', async({page})=>
// {
//    const checkbox = page.locator('input[id="sun"]');
//    await expect(checkbox).toBeVisible();
//    await checkbox.check();
//    await expect(checkbox).toBeChecked();
//    const checkboxes = page.getByRole('checkbox');
//    for(let i = 0; i< await checkboxes.count(); i++)
//    {
//     await checkboxes.nth(i).check();
//     await expect(checkboxes.nth(i)).toBeChecked();
//     }
//     await page.waitForTimeout(5000);
//     await page.close();

// });

// test('Uncheck last 3 checkboxes', async ({ page }) => {

//     const fri = page.locator('#fri');
//     const sat = page.locator('#sat');
//     const sun = page.locator('#sun');

//     await fri.uncheck();
//     await sat.uncheck();
//     await sun.uncheck();

//     await expect(fri).not.toBeChecked();
//     await expect(sat).not.toBeChecked();
//     await expect(sun).not.toBeChecked();

//     const checkboxes = page.getByRole('checkbox');

// for (let i = 0; i < await checkboxes.count(); i++) {
//     if (i === 1 || i === 3 || i === 6) {
//         await checkboxes.nth(i).check();
//         await expect(checkboxes.nth(i)).toBeChecked();
//     } else {
//         await expect(checkboxes.nth(i)).not.toBeChecked();
//     }
// }
//     await page.waitForTimeout(5000);
//     await page.close();
// });


// test('Verify Select checkbox with label Fri',async({page})=>
// {
//     const fri = page.locator('input[id="fri"]');
//     await fri.check();
//     expect(fri).toBeChecked();
//         await page.waitForTimeout(5000);
//     await page.close();
// });

// test('Verify Locate Submit button',async({page})=>
// {
//     const button = page.locator('#dataEntryForm button[type="submit"]');
//     await expect(button).toBeVisible();
//     await button.click();
//     await expect(button).toBeEnabled();
//     await page.waitForTimeout(5000);
//     await page.close();
// });

// test('Leave all fields empty and click Submit', async ({ page }) => {

//     const fullname = page.getByLabel('Full name');
//     const email = page.getByLabel('Email');
//     const phone = page.getByLabel('Phone');
//     const address = page.getByLabel('Address');

//     // Clear all fields
//     await fullname.fill('');
//     await email.fill('');
//     await phone.fill('');
//     await address.fill('');

//     // Click Submit
//     const button = page.locator('form#dataEntryForm button[type="submit"]');
//     await button.click();

//     // Verify validation
//     await expect(fullname).toHaveClass(/input-error/);
// });

// test('Enter invalid email format', async ({ page }) => {

//     const email = page.getByLabel('Email');

//     await email.fill('abc');

//     const button = page.locator('form#dataEntryForm button[type="submit"]');
//     await button.click();

//     await expect(email).toHaveClass(/input-error/);
// });
// test('Enter invalid email format', async ({ page }) => {

//     const email = page.getByLabel('Email');

//     await email.fill('abc');

//     const button = page.locator('form#dataEntryForm button[type="submit"]');
//     await button.click();

//     await expect(email).toHaveJSProperty('validity.valid', false);
// });

// test('Enter more than 15 chars in name', async ({ page }) => {

//     const fullname = page.getByLabel('Full name');

//     await fullname.fill('1234567890123456'); // 16 characters

//     await expect(fullname).toHaveValue('123456789012345'); // only 15 accepted

// });
// test('Enter alphabets in phone field', async ({ page }) => {

//     const phone = page.getByLabel('Phone');

//     await phone.fill('abc');

//     // Alphabets should be restricted
//     await expect(phone).toHaveValue('');
//         await page.waitForTimeout(5000);
//     await page.close();
// });