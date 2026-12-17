Feature: Network interception module

  Scenario: Show no orders when the customer orders response is mocked
    Given I login to Ecommerce with the existing fixture account
    When I mock the customer orders response with no orders
    And I open the orders page
    Then the no orders message should be visible

  Scenario: Block unauthorized order details request
    Given I login to Ecommerce with "nikhilguravnkil1@gmail.com" and "Nikhil@123"
    When I open the orders page
    And I intercept the order details request with an unauthorized order
    And I click the first order view button
    Then the unauthorized order message should be visible
