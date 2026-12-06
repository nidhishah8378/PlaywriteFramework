import { test, expect } from '@playwright/test';
import { log } from 'console';

test("Verify New tab", async({browser})=>
{
    const contex = await browser.newContext(
        {
            httpCredentials:
            {
                username:'admin',
                password:'admin'
            }
        }
    );
    const page = await  contex.newPage();
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await page.waitForTimeout(5000);
});

// diffrnce pop up, alret,basic autintication interviw que