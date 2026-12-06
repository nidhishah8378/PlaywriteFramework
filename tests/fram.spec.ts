/*what is fram:- it is html element that allow to one page to be embedded into 
another we page. 
frame,iframe:- aa beene frameset ma hoi
frameset:- it is collection of multiple frame
method how to axcess frame:-
1.page.frame(locatore)// not heaving auto wait atle promise return nai kre
2.page.framelocatore(locator) auto wait(await) automatic consider await
3.page.frame()// return all the frame avalilabe all the frame
*/
 

import test, { expect } from "@playwright/test";

// test('verify autoplay visible',async ({page})=>
// {
//    await page.goto("https://ui.vision/demo/webtest/frames/");
//    const totalframes =page.frames();
//    console.log(totalframes.length);
//    await expect(totalframes.length).toBe(7);
//    const frame1 = page.frameLocator("frame[ src='frame_1.html']");
//    const mytext = frame1.locator("input[name='mytext1']");
//    await mytext.fill("hello");
//    await page.waitForTimeout(5000);
// });

// url thi locate kryu frame ne 
// test('verify autoplay visible',async ({page})=>
// {
//    await page.goto("https://ui.vision/demo/webtest/frames/");
//    const totalframes =page.frames();
//    console.log(totalframes.length);
//    await expect(totalframes.length).toBe(7);
//    // const frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'});
//     const frame_3 = page.frameLocator("frame[ src='frame_3.html']");
//    // if(frame1)
//    // {
//           const mytext = frame_3.locator("input[name='mytext3']");
//             await mytext.fill("hello");
//          const chilframe = frame_3.frameLocator('iframe[src*="docs.google.com/forms"]');

//        const radio = chilframe.getByRole('radio', {
//     name: 'Hi, I am the UI.Vision IDE'
// });

// await radio.click();

//            const checkbox = chilframe.getByRole('checkbox',{name:'Web Testing'});
//            await checkbox.check();
    
//          // } 
//    // else
//    // {
//    //    console.log('frame is not available');
      
//    // }
// });


// assignment frame
test('verify autoplay visible', async({page})=>
{
   await page.goto("https://ui.vision/demo/webtest/frames/");
   const frame2 = page.frameLocator("frame[ src='frame_2.html']");
   const textinput = frame2.locator("input[name='mytext2']");
   await textinput.fill('testing');
   // frame 4 url
   const frame4 = page.frameLocator("frame[src='frame_4.html']");
   const text4 = frame4.locator("input[name='mytext4']");
   await text4.fill('Hello frame');
   // next button
   const frame3 = page.frameLocator("frame[src='frame_3.html']");
   const gogleform = frame3.frameLocator('iframe[src*="docs.google.com/forms"]');
   const nextbutton = gogleform.getByRole('button', { name: 'Next' });
   await nextbutton.click();

   await page.waitForTimeout(5000);
});