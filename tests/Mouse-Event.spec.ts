import test,{ expect } from "@playwright/test"; 


// test("Verify Toggle event", async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/autoplay");

//     const tooglebutton = page.locator('#toggleBtn');

//     const orizanaltext = await tooglebutton.innerText();
//     console.log(orizanaltext);

//     await tooglebutton.click();
//     await page.waitForTimeout(5000);

//     await tooglebutton.click();
//     await page.waitForTimeout(5000);

//     const changetext = await tooglebutton.innerText();
//     console.log(changetext);

//     expect(changetext).not.toBe(orizanaltext);

// });


// test("Verify rite click",async({page})=>
// {
//      await page.goto("https://sdetqa.vercel.app/autoplay");
//      const rightclick = page.locator('#rightClickBtn');
//      await rightclick.click({button:'right'});
//      const alloption = page.locator('#customContextMenu button').allInnerTexts();
//      console.log(await alloption);
//      const quickbutton = page.locator('button',{hasText:'Quit'});
//      await expect(quickbutton).toBeVisible();
//      await page.waitForTimeout(5000);
//      page.on('dialog',(dialog)=>{
//         expect(dialog.message()).toContain('Quit');
//         dialog.accept();
//      })
//      await quickbutton.click();
//      await page.waitForTimeout(5000);
// })

// hover
// test('Verify hover button',async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const hoverbutton = page.locator('span',{hasText:'Hover me'});
//     await expect(hoverbutton).toBeVisible();
//     await hoverbutton.hover();
//     const title = await hoverbutton.getAttribute('title');
//     await expect(title).toBe('This is a tooltip');
//     await page.waitForTimeout(5000);
// });

//hover alret
test('Verify dobbleclick     hover button',async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const hoverbutton = page.getByRole('button',{name :'Double click'});
      await page.waitForTimeout(5000);
     page.on('dialog',async(dialog)=>{
        expect(dialog.message()).toContain('Double clicked!');
          await page.waitForTimeout(3000);
        dialog.accept();
        await page.waitForTimeout(3000);
     })
    await hoverbutton.dblclick();
    await page.waitForTimeout(5000);
});

