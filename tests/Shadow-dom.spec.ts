import { test, expect } from '@playwright/test';

test("Shadow Dom Example", async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const shadowheading = page.locator('h3',{hasText:'Shadow DOM'});
    await shadowheading.scrollIntoViewIfNeeded();
    await expect(shadowheading).toBeVisible(); 
    const shadowhost = page.locator("#shadow_host");
    await expect(shadowhost).toBeVisible();
    await expect(shadowhost.getByText("Mobiles")).toBeVisible();
    const nested = shadowhost.locator("#nested_shadow_host");
    await expect(nested).toBeVisible();
    await expect(shadowhost.getByText("Laptops")).toBeVisible();
    const textbox = shadowhost.locator("input[type='text']");
    await textbox.fill("Hello");
    await expect(textbox).toHaveValue('Hello');
    await page.waitForTimeout(5000);
});

// shadow host ni andar shadow root hoi che
// shadow rooot ni andar hoi element
// element ni andar shadow host hoi and shadow root e hoi and eni andar element pn hoi.
//  and aa badha element e dom ni andar hoi che dom na ele page.locator thi excess thai
// 