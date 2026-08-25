import { test as base } from "@playwright/test"; 
import { LoginPage } from "../pageObjects/LoginPage"; 
import { DashboardPage } from "../pageObjects/DashboardPage"; 
import { CartPage } from "../pageObjects/CartPage"; 
import { CheckoutPage } from "../pageObjects/checkoutPage";
import { ConfirmationPage } from "../pageObjects/ConfirmationPage";
import { OrdersHistoryPage } from "../pageObjects/OrdersHistoryPage";

type PageFixtures = {

    loginPage : LoginPage;
    dashBoardPage : DashboardPage;
    cartPage : CartPage;
    checkoutPage : CheckoutPage;
    confirmationPage : ConfirmationPage;
    ordersHistoryPage : OrdersHistoryPage;

}

export const test = base.extend<PageFixtures> (
    {
        loginPage: async({page}, use) => {
            await use(new LoginPage(page));
        },

        dashBoardPage: async({page}, use) => {
            await use(new DashboardPage(page));
        },

        cartPage: async({page}, use) => {
            await use(new CartPage(page));
        },

        checkoutPage: async({page}, use) => {
            await use(new CheckoutPage(page));
        },

        confirmationPage: async({page}, use) => {
            await use(new ConfirmationPage(page));
        },

        ordersHistoryPage: async({page}, use) => {
            await use(new OrdersHistoryPage(page));
        }
    }
)