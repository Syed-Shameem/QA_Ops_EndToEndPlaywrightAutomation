import { Page, Locator } from "@playwright/test";

export class DashboardPage {

    private readonly page: Page;
    private readonly products: Locator;
    private readonly productTitles: Locator;
    private readonly cart: Locator;

    constructor(page: Page) {
        this.page = page;

        this.products = page.locator(".card-body");
        this.productTitles = page.locator("//div[@class = 'card-body']/h5/b");
        this.cart = page.locator("[routerlink*= 'cart']");
    }

    async printProducts() {
        await this.productTitles.first().waitFor();
        const allProducts = await this.productTitles.allTextContents();
        console.log(allProducts);

    }

    async addProductToCart(productName: string) {
        const itemCount = await this.products.count();
        for (let i = 0; i < itemCount; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //as text is present we are directly passing it in our locator 
                await this.products.nth(i).locator("text = Add To Cart").click();
                break;
            }
        }
    }

    async goToCart(){
        await this.cart.click();
    }
}