import test, { expect } from "@playwright/test";

test.beforeEach(async ({page})=>
{
   await page.goto("https://sdetqa.vercel.app/autoplay");
    //  await page.waitForTimeout(5000);
    //  await page.close();
});


// test('Verify Count number of rows in the table', async({page})=>
// {
//    const staticTable = page
//         .getByRole('heading', { name: 'Static Web Table' })
//         .locator('..')
//         .getByRole('table');

//     const rows = staticTable.locator('tbody tr');
//     await expect(rows).toHaveCount(4);


// });

// test('Verify Count number of columns in the table',async({page})=>
// {
//     const tablecolumn = page.getByRole('heading', {name:'Static Web Table'})
//        .locator('..').getByRole('table');

//     const row = tablecolumn.locator('tbody tr').first().locator('td');
//     await expect(row).toHaveCount(5);
// });

// test('Verify Read data from 2nd row',async({page})=>
// {
//    const table =page.getByRole('table').first();
//    const row = table.locator('tr').nth(3);
//    const data = await row.locator('td').allInnerTexts();
//     console.log(data);


//     expect(data).toEqual([
//         'Keyboard',
//         'Electronics',
//         '$79',
//         '0',
//         'Out of Stock'
//     ]);
// });

// test('Verify Read all data from the table',async({page})=>
// {
//     const alldata = page.getByRole('table').first();
//     const alltablerow = await alldata.locator('tbody tr').allInnerTexts();
//     console.log(await alltablerow);
  
// });

// test('Verify Print all product names',async({page})=>
//   {
//     const table = page.getByRole('table').first();
//     const rows = table.locator('tbody tr');

//     for (let i = 0; i < await rows.count(); i++) {
//         const name = await rows.nth(i).getByRole('cell').first().innerText();
//         console.log(name);
//     }
    
// });

// test('Verify Print products where Stock', async({page})=>
// {
//    const stock = page.getByRole('table').first();
//    const stockitem = stock.locator('tbody tr').filter({hasText :'Keyboard'});
//    await expect(stockitem).toBeVisible(); 

//   console.log(await stockitem.getByRole('cell').first().innerText());
       
// });

// test('Verify Print products where Status',async({page})=>
// {
//     const instock = page.getByRole('table').first();
//     const items = instock.locator('tbody tr').filter({hasText : 'In Stock'});
//     await expect(items.first()).toBeVisible();

//     console.log(await items.getByRole('cell').first().innerText());
    
// });

// test('Verify Count number of products In Stock', async({page})=>
// {
//      const itemsin = page.getByRole('table').first()
//      const counti = itemsin.locator('tbody tr').filter({hasText:'In Stock'});
//      console.log(await counti.count());
//      await expect(counti).toHaveCount(3);     
// });

// test('Verify Count number of products',async({page})=>
// {
//     const outstock = page.getByRole('table').first();
//     const items = outstock.locator('tbody tr').filter({hasText:'Out of Stock'});
//     console.log(await items.count());
//     await expect(items).toHaveCount(1);
// });

// test('Verify Get price of a specific product',async({page})=>
// {
//     const specific = page.getByRole('table').first();
//     const mouseRow = specific.getByRole('row').filter({ hasText: 'Mouse' });
//     const price = await mouseRow.locator('td').nth(2).textContent();
//     console.log(price?.trim());

//     await expect(mouseRow.locator('td').nth(2)).toHaveText('$29');
// });


test('Calculate total price of all products', async ({ page }) => {

    const table = page.getByRole('table').first();

    const prices = await table.locator('tbody tr td:nth-child(3)').allTextContents();

    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += Number(prices[i].replace('$', ''));
    }

    console.log(total);

   expect(total).toBe(1456);

});

test('Find product with highest price', async ({ page }) => {

    const table = page.getByRole('table').first();

    const laptop = table.getByRole('row').filter({ hasText: 'Laptop' });

    const price = await laptop.locator('td').nth(2).innerText();

    console.log('Laptop ($' + price.replace('$', '') + ')');

    await expect(price).toBe('$999');

});
