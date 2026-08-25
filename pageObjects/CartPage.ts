import { Page,Locator,expect } from "@playwright/test";

export class CartPage {

    private readonly page : Page;
    private readonly checkout : Locator;

    constructor(page : Page){

        this.page = page;
        this.checkout = page.locator("//button[text() = 'Checkout']");
    }

    async verifyProduct(productName : string){
        await expect(this.page.locator("h3",{hasText : productName})).toBeVisible();
    }

    async goToCheckout(){
        await this.checkout.click();
    }
}