import {test,expect} from '@playwright/test';

test('UI TestRunner and Inbuildlocators', async({page}) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");

    //getByLabel --> if its under label tag best used in to locate checkbox,radiobutton and dropdown
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Male");

    await page.waitForTimeout(2000);

})