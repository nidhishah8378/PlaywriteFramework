import { Page,Locator, expect } from "@playwright/test";

export class homepage
{ 
    // initilization
     private readonly page: Page;
     private readonly productlink:Locator;
     private readonly addtocartbutton: Locator;
     private readonly cartclick: Locator;
  //    
    constructor(page:Page)
    {
       this.page = page;
       
       this.productlink = page.locator("#tbodyid div.card h4.card-title a");
       this.addtocartbutton = page.getByRole("link", { name: "Add to cart" });
       this.cartclick = page.locator("#cartur");
        
    }
    
    async navigattolink()
    {
       await this.cartclick.click();
    }
    
    async selectproducttitle(productname:string)
    {
      await this.productlink.first().waitFor({
        state: "visible",
        timeout: 10000
    });
         const productelement = await this.productlink.all();
         for(const product of productelement)
         {
          const name = await product.textContent();
          if(name?.trim()===productname)
          {
            await product.click();
            return;
          }
         }

           throw new Error(`product "${productname}" not found on the page`);
    
    } 

  async addproducttocart(productname: string): Promise<string> {

    await this.selectproducttitle(productname);

    const dialogPromise = this.page.waitForEvent("dialog");

    await this.addtocartbutton.click();

    const dialog = await dialogPromise;

    const msg = dialog.message();

    await dialog.accept();

    return msg;
}
}