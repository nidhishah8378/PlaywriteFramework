import { test, expect } from '@playwright/test';
import { count, log } from 'console';

// test("Shadow Dom Example", async({page})=>
// {
//     await page.goto("https://sdetqa.vercel.app/autoplay");
//     const svgwheading = page.locator('h3',{hasText:'SVG Elements'});
//     await svgwheading.scrollIntoViewIfNeeded();
//     await expect(svgwheading).toBeVisible();
//     let circle = page.locator("svg circle");
//     await expect(circle).toBeVisible();
//     const fill = await circle.getAttribute("fill");
//     expect(fill).toBe('DeepSkyBlue');
//     let rect = page.locator("#rect-shape");
//     await expect(rect).toBeVisible();
//     let shap = page.locator(".shape");
//     expect(await shap.count()).toBe(4);
//     await page.waitForTimeout(5000);
// });

test("Shadow Dom Example", async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const svgwheading = page.locator('h3',{hasText:'SVG Elements'});
    await svgwheading.scrollIntoViewIfNeeded();
    await expect(svgwheading).toBeVisible();
    const bar = page.locator("svg").nth(1).locator("rect");
    expect(await bar.count()).toBe(5);

    // loop

    let label = page.locator("svg").nth(1).locator('text');
    for(let i=0;i<await bar.count();i++)
    {
        console.log(await label.nth(i).textContent());
        
    }
    expect(await label.count()).toBe(5);

    for(let i=0;i<await bar.count();i++)
    {
        console.log(await bar.nth(i).getAttribute("height"));
        
    }
    await page.waitForTimeout(5000);
});
// find badha thi occhi heights and badha thi vadhare heights min and max
