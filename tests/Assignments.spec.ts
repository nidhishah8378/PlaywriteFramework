import test, { expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/filters_practice");
});
// 1.Verify "Add to cart" for Product 2
// test('Verify Add to cart" for Product 2', async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/filters_practice");
//       // 2 & 3. Locate Product 2 and find Add to cart button
//      const product = page.locator("//li[h3[text()='Product 2']]//button")
//      await expect(product).toHaveText('Add to cart');
//      await expect(product).toBeVisible();
//      page.getByRole('listitem')
//     .filter({ hasText: 'Product 2' })
//     .getByRole('button', { name: 'Add to cart' });
//      await product.click();
//      await page.waitForTimeout(5000);
//      await page.close();
// });
// test('Count items not having "Out of stock', async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/filters_practice");
//      // 2. Find all product list items
//     // 3. Remove items having "Out of stock"
//        const stockList = page
//         .getByText("Filter · hasNotText")
//         .locator("..")
//         .getByRole("list");
//     const items = stockList
//         .getByRole("listitem")
//         .filter({ hasNotText: "Out of stock" });
//       // 4. Count available items
//     console.log('Available items:', await items.count());
//         // 5. Verify that 3 items are displayed
//     await expect(items).toHaveCount(3);
  
// });
// test('Find items with "In stock', async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/filters_practice"); 
//   const items = page.getByRole('listitem')
//     .filter({ hasText: 'In stock' });

// console.log(await items.count());

// await expect(items).toHaveCount(3);
// // loop
// for(let i = 0; i<await items.count(); i++)
// {
//     console.log(await items.nth(i).innerText());
    
// }
// });

// test('Verify Find items with "Out of stock', async({page})=>
// {
//     const listitems = page.getByRole('listitem')
//      .filter({hasText: 'Out of stock'});
//      console.log(await listitems.count());
//     await expect(listitems).toHaveCount(2);
//     for(let i = 0; i < await listitems.count(); i++)
//     {
//       console.log(await listitems.nth(i).innerText());
      
//     }
// });

// test('Verify elements using data-testid', async({page})=>
// {
//   const apple = page.getByTestId('apple');
//   const banana = page.getByTestId('banana');
//   const orange = page.getByTestId('orange');
//   await expect(apple).toBeVisible();
//   await expect(apple).toHaveText('🍏 apple');

//   await expect(banana).toBeVisible();
//   await expect(banana).toHaveText('🍌 banana');

//   await expect(orange).toBeVisible();
//   await expect(orange).toHaveText('🍊 orange');
//   const items = page.locator('[data-testid]');
//   for(let i = 0; i <await items.count(); i++)
//   {
//     const iteamsindex = await items.nth(i).innerText();
//     if(iteamsindex.includes('orange'))
//     {
//         console.log("Apple index:", i);
//     }
//   }
//  });

// test('Verify Find "Say goodbye" button for John', async({page}) =>
// {
//   const button =page.getByRole('listitem')
//     .filter({ hasText: 'John' })
//     .getByRole('button', { name: 'Say hello' });
//   console.log(await button.count());
//   await expect(button).toBeVisible();

// // second test case
//   const marybutton = page.getByRole('listitem')
//     .filter({hasText : '👤 Mary'})
//     .getByRole('button', {name :'Say goodbye'});
//   console.log(await marybutton.count());
//   await expect(marybutton).toBeVisible();
//   await page.getByRole('button').count();
//    const buttons = page
//   .getByRole('listitem')
//   .filter({ hasText: 'John' })
//   .getByRole('button');
//    console.log(await buttons.count());  
// }); 

// test('Verify Find "Subscribe" buttons using multiple conditions',async({page})=>
// {
//   const subbutton = page.locator('.btn-primary[title="Subscribe"]');
//   await expect(subbutton).toBeVisible();
//   console.log(await subbutton.count());
//   await expect(subbutton).toContainText('Subscribe');
//   // unscbscribe
//   const unsubbuuton = page.locator(' .btn-outline[title="Unsubscribe"]');
//   await expect(unsubbuuton).toBeVisible();
//    console.log(await unsubbuuton.count());
//   await expect(unsubbuuton).toContainText('Unsubscribe');
// });

// test('Verify Find "details" buttons for done tasks', async({page})=>
// {
//    const doneTasks = page
//     .getByRole('listitem')
//     .filter({ hasText: 'done' });

//   const details = doneTasks.getByRole('button', {
//     name: 'details'
//   });

//   console.log(await details.count());
//   await expect(details).toHaveCount(2);

//   // Pending task
//   const pendingTask = page
//     .getByRole('listitem')
//     .filter({ hasText: 'pending' });

//   console.log(await pendingTask.count());
//   await expect(pendingTask).toHaveCount(1);

//   // Task A-D list
//   const taskList = page.getByRole('list').last();

//   // Tasks NOT marked "done"
//   const notDoneTasks = taskList
//     .getByRole('listitem')
//     .filter({ hasNotText: 'done' });

//   console.log(await notDoneTasks.count());
//   await expect(notDoneTasks).toHaveCount(2);
//   })

// test('Verify Product 2 button', async ({ page }) => {

//   const product2 = page
//     .getByRole('listitem')
//     .filter({ hasText: 'Product 2' });

//   const button = product2.getByRole('button', {
//     name: 'Add to cart'
//   });

//   await expect(button).toBeVisible();
//   await expect(button).toHaveText('Add to cart');
// });

test('Verify stock status counts', async ({ page }) => {

  const inStock = page
    .getByRole('listitem')
    .filter({ hasText: 'In stock' });

  const outOfStock = page
    .getByRole('listitem')
    .filter({ hasText: 'Out of stock' });

  console.log(await inStock.count());
  console.log(await outOfStock.count());

  await expect(inStock).toHaveCount(3);
  await expect(outOfStock).toHaveCount(2);
});