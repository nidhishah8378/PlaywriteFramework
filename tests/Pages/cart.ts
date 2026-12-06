import { Page, Locator } from "@playwright/test";

export class CartPage {
    private readonly page: Page;
    private readonly productRow: Locator;
    private readonly productNameCell: Locator;
    private readonly deleteButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productRow = this.page.locator("#tbodyid tr");
        this.productNameCell = this.page.locator("#tbodyid tr td:nth-child(2)");
        this.deleteButton = this.page.locator("#tbodyid tr td:last-child a");
    }

    async waitForCartLoad() {
        // Wait for at least the first product row to be rendered from the /viewcart API
        await this.productRow.first().waitFor({ state: "visible", timeout: 15000 });
    }

    async isProductInCart(productName: string): Promise<boolean> {
        await this.waitForCartLoad();
        const productNames = await this.productNameCell.allTextContents();
        return productNames.some(name => name.trim() === productName);
    }
    async delectecart(productname:string)
    {
        const count = this.productRow.count();
        for(let i=0; i<count; i++)
        {
            const row = this.productRow.nth(i);

            const celltext = await row.textContent();
            if(celltext?.includes(productname))
            {
                await row.getByRole('link',{name:'Delete'}).click();
                await row.waitFor({state:'detached'});
                break;
            }

        }
    }
}