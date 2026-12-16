Feature: Ecommerce validations

Scenario: Placeing the Order
Given A login to Ecommerce application with "nikhilguravnkil1@gmail.com" and "Nikhil@123"
When Add "zara coat 4" to cart
Then Verify "zara coat 4" is displayed in the cart
When Enter valid details and place the Order
Then Verify order in present in the order
