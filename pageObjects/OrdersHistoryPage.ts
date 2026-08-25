import { Page, Locator, expect } from "@playwright/test";

export class OrdersHistoryPage {

    private readonly page: Page;
    private readonly ordersTable: Locator;
    private readonly rows: Locator;
    private readonly orderSummaryOrderID: Locator;
    private readonly billingEmail: Locator;
    private readonly billingCountry: Locator;
    private readonly deliveryEmail: Locator;
    private readonly deliveryCountry: Locator;

    constructor(page: Page) {
        this.page = page;
        this.ordersTable = this.page.locator("table tbody");
        this.rows = this.page.locator("table tbody tr");
        this.orderSummaryOrderID = this.page.locator(".col-text");
        this.billingEmail = this.page.locator("//div[normalize-space()='Billing Address']/following-sibling::p[1]");
        this.billingCountry = this.page.locator("//div[normalize-space()='Billing Address']/following-sibling::p[2]");
        this.deliveryEmail = this.page.locator("//div[normalize-space()='Delivery Address']/following-sibling::p[1]");
        this.deliveryCountry = this.page.locator("//div[normalize-space()='Delivery Address']/following-sibling::p[2]");
    }

    async searchOrderAndSelect(orderID : string) {
        await this.ordersTable.waitFor();
        const rowsCount = await this.rows.count();
        let orderFound = false;
        for (let i = 0; i < rowsCount; i++) {
            const rowOrderId = (await this.rows.nth(i).locator("th").textContent())?.trim() ?? "";
            if (orderID.includes(rowOrderId)) {
                await this.rows.nth(i).locator("button[class = 'btn btn-primary']").click();
                orderFound = true;
                break;
            }
        }
    }

    async verifyOrderSummary(orderID : string, email : string, country : string){

        await expect(this.orderSummaryOrderID).toHaveText(orderID);
        
        await expect(this.billingEmail).toHaveText(email);
        await expect(this.billingCountry).toContainText(country);

        await expect(this.deliveryEmail).toHaveText(email);
        await expect(this.deliveryCountry).toContainText(country);
    }

}