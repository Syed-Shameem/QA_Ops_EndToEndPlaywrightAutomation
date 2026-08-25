import {Page,Locator} from '@playwright/test';

export class LoginPage {

    private readonly page : Page;
    private readonly userName : Locator;
    private readonly password : Locator;
    private readonly signInButton : Locator;

    constructor(page : Page){

        this.page = page;

        this.userName = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signInButton = page.locator("#login");
    }

    async navigate(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(email : string, password : string){
        await this.userName.fill(email);
        await this.password.fill(password);
        await this.signInButton.click();
    }

}