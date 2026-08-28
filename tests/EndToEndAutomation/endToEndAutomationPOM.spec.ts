//End to End Playwright Automation project based on POManager
import {test,expect} from '@playwright/test';
import { POManager } from '../../pageObjects/POManager';
import testData from "../../testData/endToEndTestData.json";

for(const data of testData){
test(`end To End Automation ${data.testCase}`,{tag: '@regression'}, async({page}) =>{

   const poManager = new POManager(page); 
    
    //Login Page action
    const loginPage = poManager.getLoginPage();
    await loginPage.navigate();
    await loginPage.validLogin(data.login.email,data.login.password);
     
    //Dashboard Page action
    const dashBoardPage = poManager.getDashboardPage();
    await dashBoardPage.printProducts();
    await dashBoardPage.addProductToCart(data.dashboard.productName);
    await dashBoardPage.goToCart();

    //Cart Page action
    const cartPage = poManager.getCartPage();
    await cartPage.verifyProduct(data.dashboard.productName);
    await cartPage.goToCheckout();

    //Checkout Page action
    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.fillPaymentDetails
    (
     data.checkout.cardNumber, data.checkout.expiryMonth, data.checkout.expiryYear, 
     data.checkout.cvv, data.checkout.cardHolder
   );
    
    await checkoutPage.selectCountry(data.checkout.searchCountry,data.checkout.country);
    await checkoutPage.verifyEmail(data.login.email);
    await checkoutPage.placeOrder();

    //Confirmation Page action
    const confirmationPage = poManager.getConfirmationPage();
    await confirmationPage.verifyOrderPlaced(data.confirmation.thankYouMessage);
    const orderID = await confirmationPage.getOrderID();
    console.log("Generated Order ID:", orderID);
    await confirmationPage.goToOrdersHistory();

    //OrderHistory Page action
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderID);
    await ordersHistoryPage.verifyOrderSummary(orderID,data.login.email,data.checkout.country);

    
})
}