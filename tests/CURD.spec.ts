import test, { expect } from "@playwright/test";
 // describe ek karta vadhare test case lakhava mate                                                  //    describe no use thai che
test('Velidate the title', async({page})=>
{
      await page.goto("https://sdetqa.vercel.app/autoplay");  
    //1 Validate the table title
    const title = page.locator("h3",{hasText : 'Web Table with CRUD'});
    await expect(title).toBeVisible();
    // 2. Validate the table contains alice and bob records
    const tablecount = page.locator("#dynamicTable");
    const defaultvalue = page.locator("tbody tr", {hasText : "Alice"});
    const bob = page.locator("tbody tr", {hasText : "Bob"});
    await expect(defaultvalue).toBeVisible();
    await expect(bob).toBeVisible();
    await expect(tablecount.locator("tbody tr")).toHaveCount(2);
    //3. Validate curd table heding
    console.log(await tablecount.locator('thead th').allInnerTexts());
    await expect(tablecount.locator('thead th')).toHaveText(['#', 'Name', 'Role', 'Action']);
    // 4 Validate the add record functionality
    const newname =page.locator('#newName');
    const newrole = page.locator('#newRole');
    const addbutton = page.getByRole("button",{name : 'Add'});
    await expect(newname).toBeVisible();
    await expect(newname).toBeEnabled();
    await expect(newrole).toBeVisible();
    await expect(newrole).toBeEnabled();
    await expect(addbutton).toBeEnabled();
    await newname.fill('test');
    await newrole.fill('testing');
    await addbutton.click();
    const testrecord = page.locator("tbody tr", {hasText : "test"});
    await expect(testrecord).toBeVisible();
    // 5 dynamic btton
     const dynamic = page.locator("#dynamicTable");
     const buttondynamic = page.getByRole('button',{name:'Dynamic'});
     await expect(buttondynamic).toBeVisible();
     await expect(buttondynamic).toBeEnabled();
     await buttondynamic.click();
     //verify new
     const newdynamic = page.locator('#dynamicTable tbody tr').filter({hasText:'New'});
     expect(newdynamic).toBeVisible();
     // search
     const search = page.getByPlaceholder('Search table...');
     await search.fill('Bob');
     await search.fill('Alice')
     const bob1 = page.locator('#dynamicTable tbody tr').filter({ hasText: 'Bob' });
    //  const bob2 = page.locator('#dynamicTable tbody tr').filter({hasText:'Alice'});
     await expect(bob1).toBeVisible();
      // await expect(bob2).toBeVisible();
    // await expect(tablecount.locator("tbody tr")).toHaveCount(3);
    //delete
    
    await page.waitForTimeout(5000);
    await page.close();
    
});
