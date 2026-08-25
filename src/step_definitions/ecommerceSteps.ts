import { Given, When, Then } from '@cucumber/cucumber';
import testData from '../../testData/endToEndTestData.json';


// Login using test data selected from the Feature file
Given(
    'the user is logged into the Ecommerce application with {string}',
    { timeout: 100 * 1000 },
    async function (testCase) {

        // Get the Login Page object from the Page Object Manager
        const loginPage = this.poManager.getLoginPage();

        // Find the test data that matches the testCase value
        // received from the Cucumber Examples table (User1 / User2)
        const data = testData.find(
            (item) => item.testCase === testCase
        );

        // Stop the test with a clear error if matching test data is not found
        if (!data) {
            throw new Error(
                `Test data not found for testCase: ${testCase}`
            );
        }

        // Store the selected test data in Cucumber World
        // so that all subsequent steps can access the same data
        this.data = data;

        // Navigate to the Ecommerce login page
        await loginPage.navigate();

        // Login using email and password from the selected JSON test data
        await loginPage.validLogin(
            this.data.login.email,
            this.data.login.password
        );
    }
);


// Add the product from the selected JSON test data to the Cart
When(
    'the user adds product to the Cart',
    async function () {

        // Get the Dashboard Page object from the Page Object Manager
        const dashboardPage =
            this.poManager.getDashboardPage();

        // Print the available products for debugging/logging purposes
        await dashboardPage.printProducts();

        // Add the product associated with the current test data to the Cart
        await dashboardPage.addProductToCart(
            this.data.dashboard.productName
        );

        // Navigate from the Dashboard to the Cart
        await dashboardPage.goToCart();
    }
);


// Verify that the selected product is displayed in the Cart
Then(
    'product should be displayed in the Cart',
    async function () {

        // Get the Cart Page object from the Page Object Manager
        const cartPage =
            this.poManager.getCartPage();

        // Verify that the expected product is present in the Cart
        await cartPage.verifyProduct(
            this.data.dashboard.productName
        );

        // Navigate from the Cart to the Checkout page
        await cartPage.goToCheckout();
    }
);


// Enter payment details from the selected JSON test data and place the Order
When(
    'the user enters valid payment details and places the Order',
    { timeout: 100 * 1000 },
    async function () {

        // Get the Checkout Page object from the Page Object Manager
        const checkoutPage =
            this.poManager.getCheckoutPage();

        // Fill the payment details using data from the current test case
        await checkoutPage.fillPaymentDetails(
            this.data.checkout.cardNumber,
            this.data.checkout.expiryMonth,
            this.data.checkout.expiryYear,
            this.data.checkout.cvv,
            this.data.checkout.cardHolder
        );

        // Search for and select the country using test data
        await checkoutPage.selectCountry(
            this.data.checkout.searchCountry,
            this.data.checkout.country
        );

        // Verify that the logged-in user's email is displayed correctly
        await checkoutPage.verifyEmail(
            this.data.login.email
        );

        // Place the order
        await checkoutPage.placeOrder();
    }
);


// Verify that the Order Confirmation message is displayed
Then(
    'the Order Confirmation message should be displayed',
    async function () {

        // Get the Confirmation Page object from the Page Object Manager
        this.confirmationPage =
            this.poManager.getConfirmationPage();

        // Verify the expected Thank You message from the JSON test data
        await this.confirmationPage.verifyOrderPlaced(
            this.data.confirmation.thankYouMessage
        );
    }
);


// Get the Order ID and navigate to Order History
When(
    'the user navigates to the Order History',
    async function () {

        // Retrieve the generated Order ID from the Confirmation page
        this.orderID =
            await this.confirmationPage.getOrderID();

        // Print the generated Order ID in the console for debugging/reporting
        console.log(
            'Generated Order ID:',
            this.orderID
        );

        // Navigate to the Order History page
        await this.confirmationPage.goToOrdersHistory();
    }
);


// Verify that the generated Order ID is present in Order History
Then(
    'the Order should be present in the Order History',
    async function () {

        // Get the Orders History Page object from the Page Object Manager
        const ordersHistoryPage =
            this.poManager.getOrdersHistoryPage();

        // Search for the generated Order ID and select the matching order
        await ordersHistoryPage.searchOrderAndSelect(
            this.orderID
        );

        // Verify the Order Summary using data from the current test case
        await ordersHistoryPage.verifyOrderSummary(
            this.orderID,
            this.data.login.email,
            this.data.checkout.country
        );
    }
);