Feature: Login Feature

    @Smoke @ValidLogin
    Scenario: Login with valid credentials
        Given the user logs into the Ecommerce2 application with "rahulshettyacademy" and "Learning@830$3mK2"
        Then the title should be displayed
    
    @Smoke @InvalidLogin
    Scenario: Login with invalid credentials
        Given the user logs into the Ecommerce2 application with "syed989@gmail.com" and "Syed@007009"
        Then the error message should be displayed