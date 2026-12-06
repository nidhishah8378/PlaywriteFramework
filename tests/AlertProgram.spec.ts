import {test,expect} from "@playwright/test";
//  test("Validate Simple Alert",async({page})=>
//     {
//        await page.goto("https://sdetqa.vercel.app/autoplay");
//         page.on("dialog",async(dialog)=>{
//             console.log(dialog.type());
//             console.log(dialog.message());
//             expect(dialog.type()).toBe("alert");
//             expect(dialog.message()).toContain("Simple alert!");
//             await page.waitForTimeout(3000);
//             dialog.accept();
           
//         })
//        await page.getByRole('button',{name:'Simple'}).click();
//        await page.waitForTimeout(5000);
//     })
    // test("Validate Confirm Alert",async({page})=>
    // {
    //    await page.goto("https://sdetqa.vercel.app/autoplay");
    //      page.on("dialog",async(dialog)=>{
    //          console.log(dialog.type());
    //          console.log(dialog.message());
           
    //          await page.waitForTimeout(3000);
    //          //dialog.dismiss();
    //         if(dialog.type()==='confirm')
    //         {
    //             expect(dialog.type()).toBe("confirm");
    //             expect(dialog.message()).toContain("Confirm?");
    //             await page.waitForTimeout(3000);
    //             dialog.accept();
    //         }
    //         else
    //         {
    //              expect(dialog.type()).toBe("alert");
    //             expect(dialog.message()).toContain("Confirmed");
    //             dialog.accept();
    //         }
    //         //dialog.accept();
           
    //      })
    //    await page.getByRole('button',{name:'Confirm'}).click();
    //    await page.waitForTimeout(5000);
    // })

     test("Validate Prompt Alert",async({page})=>
    {
       await page.goto("https://sdetqa.vercel.app/autoplay");
         page.on("dialog",async(dialog)=>{
             console.log(dialog.type());
             console.log(dialog.message());
           
             await page.waitForTimeout(3000);
             //dialog.dismiss();
             let text = "Hi PW";
            if(dialog.type()==='prompt')
            {
                expect(dialog.type()).toBe("prompt");
                expect(dialog.message()).toContain("Enter name:");
                await page.waitForTimeout(3000);
                dialog.accept(text);
                
               
            }
            else
            {
                expect(dialog.type()).toBe("alert");
                expect(dialog.message()).toContain(text);
                dialog.accept();
            }
            // //dialog.accept();
           
         })
       await page.getByRole('button',{name:'Prompt'}).click();
       await page.waitForTimeout(5000);
    })


