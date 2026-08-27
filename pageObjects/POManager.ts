import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage";
import { CartPage } from "./CartPage";
import { CheckoutPage } from "./CheckoutPage";
import { ConfirmationPage } from "./ConfirmationPage";
import { OrdersHistoryPage } from "./OrdersHistoryPage";

export class POManager{

    private readonly page : Page;
    private readonly loginPage : LoginPage;
    private readonly dashboardPage : DashboardPage;
    private readonly cartPage : CartPage;
    private readonly checkoutPage : CheckoutPage;
    private readonly confirmationPage : ConfirmationPage;
    private readonly ordersHistoryPage : OrdersHistoryPage;

    
    constructor(page : Page){

      this.page = page;
      this.loginPage = new LoginPage(page);
      this.dashboardPage = new DashboardPage(page);
      this.cartPage = new CartPage(page);
      this.checkoutPage = new CheckoutPage(page);
      this.confirmationPage = new ConfirmationPage(page);
      this.ordersHistoryPage = new OrdersHistoryPage(page);
    }

    getLoginPage(){
     return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getCheckoutPage(){
        return this.checkoutPage;
    }

    getConfirmationPage(){
        return this.confirmationPage;
    }

    getOrdersHistoryPage(){
        return this.ordersHistoryPage;
    }
}