import {test,expect} from "@playwright/test";
    // test("Validate the title",async({page})=>
    // {
    //    //1. Validate the title "Web Table with CRUD"
    //    await page.goto("https://sdetqa.vercel.app/autoplay");
    //     const title = page.locator("h3",{hasText:" Dynamic System Processes Table"});
    //     await expect(title).toBeVisible();
    //     const rows =await page.locator("#taskTable tbody tr").all();
    //     console.log(rows.length);
    //     expect(rows.length).toBeGreaterThan(0);
    //     for(let r of rows) //row
    //     {
    //         const processName = await r.locator("td").nth(0).innerText();
    //        if(processName==='Chrome')
    //        {
    //             const cpuLoad = await r.locator("td",{hasText:'%'}).innerText();
    //             const network = await r.locator("td",{hasText:'Mbps'}).innerText();
    //             console.log("Table CPU",cpuLoad);
    //             console.log("Table Network",network);
    //             const expectedCPULoad= await page.locator('strong.chrome-cpu').innerText();
    //             const expectednetwork= await page.locator('strong.chrome-network').innerText();
    //             console.log("Page CPU",expectedCPULoad);
    //             console.log("Page Network",expectednetwork);
    //             expect(cpuLoad).toBe(expectedCPULoad);
    //             expect(network).toBe(expectednetwork);
    //             break;
    //        }
    //     }
        test("Validate the title",async({page})=>
    {
       //1. Validate the title "Web Table with CRUD"
       await page.goto("https://sdetqa.vercel.app/autoplay");
        const title = page.locator("h3",{hasText:" Dynamic System Processes Table"});
        await expect(title).toBeVisible();
        const rows =await page.locator("#taskTable tbody tr").all();
        console.log(rows.length);
        expect(rows.length).toBeGreaterThan(0);
        const headers =await page.locator("#taskTable thead th").allInnerTexts();
        console.log(headers);
        const diskIndex = headers.findIndex(h => h.trim()==='Disk (MB/s)');
        const memoryIndex = headers.findIndex(h => h.trim()==='Memory (MB)')
        console.log(diskIndex);
        console.log(memoryIndex);
        await page.waitForTimeout(10000);
        for(let r of rows) //row
        {
           const processName = await r.locator("td").nth(0).innerText();
           if(processName=='Firefox')
           {
                const cpuLoad = await r.locator("td").nth(diskIndex).innerText();
                const network = await r.locator("td").nth(memoryIndex).innerText();
                console.log("Table CPU",cpuLoad);
                console.log("Table Network",network);
                const expectedCPULoad= await page.locator('strong.firefox-disk').innerText();
                const expectednetwork= await page.locator('strong.firefox-memory').innerText();
                console.log("Page CPU",expectedCPULoad);
                console.log("Page Network",expectednetwork);
                expect(cpuLoad).toBe(expectedCPULoad);
                expect(network).toBe(expectednetwork);
                break;
           }
        }
    })




