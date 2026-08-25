Feature: Ecommerce validations

    @Regression
    Scenario Outline: Placing the Order
        Given the user is logged into the Ecommerce application with "<testCase>"
        When the user adds product to the Cart
        Then product should be displayed in the Cart
        When the user enters valid payment details and places the Order
        Then the Order Confirmation message should be displayed
        When the user navigates to the Order History
        Then the Order should be present in the Order History

    Examples:
        | testCase |
        | User1    |
        | User2    |





        