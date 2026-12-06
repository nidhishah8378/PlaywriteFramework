/* Keyboard Events

Keyboard Methods

inserttext/type

down

press

up  

*/

import {test, expect, Locator,Page} from "@playwright/test";

test("Keyboard events",async ({page})=>{

    await page.goto('https://gotranscript.com/text-compare');

    const inputText1 = page.locator("textarea[name='text1']");

    await inputText1.focus();

    await page.keyboard.type("test");

    await page.keyboard.down('Control');

    await page.keyboard.press('A');

    await page.keyboard.up('Control');

   // await page.keyboard.press('Control+A');

   // await page.keyboard.press('Control+C');

   await page.keyboard.down('Control');

    await page.keyboard.press('C');

    await page.keyboard.up('Control');

    await page.keyboard.press('Tab');

   // await page.keyboard.press('Control+V');

    await page.keyboard.down('Control');

    await page.keyboard.press('V');

    await page.keyboard.up('Control');

    await page.waitForTimeout(5000);

})