import { Page, Locator, expect } from "@playwright/test";

export class CheckoutPage {

    private readonly page: Page;
    private readonly cardNumber : Locator;
    private readonly month : Locator;
    private readonly year : Locator;
    private readonly cvv : Locator;
    private readonly cardName : Locator;
    private readonly country: Locator;
    private readonly dropdown: Locator;
    private readonly email: Locator;
    private readonly submitButton: Locator;

    constructor(page: Page) {

        this.page = page;
        this.cardNumber = page.locator("//div[text() = 'Credit Card Number ']/following-sibling::input");
        this.month = page.locator("//select[@class = 'input ddl']");
        this.year = page.locator("//select[@class = 'input ddl']");
        this.cvv = page.locator("//div[text() = 'CVV Code ']/following-sibling::input");
        this.cardName = page.locator("//div[text() = 'Name on Card ']/following-sibling::input");
        this.country = page.locator("[placeholder = 'Select Country']");
        this.dropdown = page.locator(".ta-results");
        this.email = page.locator(".user__name label");
        this.submitButton = page.locator(".action__submit");
    }

    async fillPaymentDetails(
        cardNumber: string, month: string, year: string, cvv: string, cardName: string) {

        await this.cardNumber.fill(cardNumber);

        await this.month.first().selectOption({ label: month });

        await this.year.last().selectOption(year);

        await this.cvv.fill(cvv);

        await this.cardName.fill(cardName);
    }

    async selectCountry(countryCode : string,countryName : string) {

        await this.country.pressSequentially(countryCode, { delay: 150 });
        await this.dropdown.waitFor();
        const options = this.dropdown.locator("button");
        const count = await options.count();
        for (let i = 0; i < count; i++) {
            const ourOption = await options.nth(i).textContent();
            if (ourOption?.trim() === countryName) {
                await options.nth(i).click();
                break;
            }

        }
    }

    async verifyEmail(email : string){
        await expect(this.email).toHaveText(email);
    }

    async placeOrder(){
        await this.submitButton.click();
    }

}