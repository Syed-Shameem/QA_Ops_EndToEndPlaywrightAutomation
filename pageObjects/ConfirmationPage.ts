import { Page, Locator, expect } from "@playwright/test";

export class ConfirmationPage{

    private readonly page : Page;
    private readonly orderConfirmationText : Locator;
    private readonly orderID : Locator;
    private readonly myOrdersButton : Locator;

    constructor(page : Page){
      this.page = page;
      this.orderConfirmationText = page.locator(".hero-primary");
      this.orderID = page.locator(".em-spacer-1 .ng-star-inserted");
      this.myOrdersButton = page.locator("button[routerlink*= 'myorders']");
    }

    async verifyOrderPlaced(thankYouMessage : string){
       await expect(this.orderConfirmationText).toHaveText(thankYouMessage);
    }

    async getOrderID(){
        
        return ((await this.orderID.textContent())?.replace(/\|/g,"").trim() ?? "");
        
    }

    async goToOrdersHistory(){
        await this.myOrdersButton.click();
    }

}