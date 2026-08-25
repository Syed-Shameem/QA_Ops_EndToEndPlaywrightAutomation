import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('the user logs into the Ecommerce2 application with {string} and {string}', 
    {timeout : 100 * 1000}, async function (username, password) {
  
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    await this.page.locator('#username').fill(username);

    await this.page.locator('#password').fill(password);

    await this.page.locator('#signInBtn').click();
});

Then('the title should be displayed', async function () {
  
    await expect(this.page).toHaveTitle('ProtoCommerce');
});

Then('the error message should be displayed', async function () {
  
    await expect(this.page.locator('.alert.alert-danger.col-md-12')).toContainText('Incorrect username/password');
});
