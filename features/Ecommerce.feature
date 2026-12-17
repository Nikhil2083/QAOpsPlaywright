Feature: Ecommerce order management

  Scenario Outline: Place an order and verify it in order history
    Given I login to the Ecommerce application with "<username>" and "<password>"
    When I add "<productName>" to the cart
    Then "<productName>" should be displayed in the cart
    When I enter valid checkout details and place the order
    Then the placed order should be present in order history

    Examples:
      | username                       | password    | productName      |
      | nikhilguravnkil1@gmail.com     | Nikhil@123  | ZARA COAT 3      |
      | nikhilguravnkil2@gmail.com     | Nikhil@123  | ADIDAS ORIGINAL  |
