// import {test,expect} from '@playwright/test';
// import { POManager } from '../../pageObjects/POManager.ts';
import { test } from '../../fixtures/pageFixture';
import testData from "../../testData/endToEndTestData.json";

for (const data of testData) {
    test(`end To End Automation ${data.testCase}`, async (
    {loginPage, dashBoardPage, cartPage, checkoutPage, confirmationPage, ordersHistoryPage }) => {

        //Login Page action

        await loginPage.navigate();
        await loginPage.validLogin(data.login.email, data.login.password);

        //Dashboard Page action

        await dashBoardPage.printProducts();
        await dashBoardPage.addProductToCart(data.dashboard.productName);
        await dashBoardPage.goToCart();

        //Cart Page action

        await cartPage.verifyProduct(data.dashboard.productName);
        await cartPage.goToCheckout();

        //Checkout Page action

        await checkoutPage.fillPaymentDetails
            (
                data.checkout.cardNumber, data.checkout.expiryMonth, data.checkout.expiryYear,
                data.checkout.cvv, data.checkout.cardHolder
            );

        await checkoutPage.selectCountry(data.checkout.searchCountry, data.checkout.country);
        await checkoutPage.verifyEmail(data.login.email);
        await checkoutPage.placeOrder();

        //Confirmation Page action

        await confirmationPage.verifyOrderPlaced(data.confirmation.thankYouMessage);
        const orderID = await confirmationPage.getOrderID();
        console.log("Generated Order ID:", orderID);
        await confirmationPage.goToOrdersHistory();

        //OrderHistory Page action

        await ordersHistoryPage.searchOrderAndSelect(orderID);
        await ordersHistoryPage.verifyOrderSummary(orderID, data.login.email, data.checkout.country);


    })
}