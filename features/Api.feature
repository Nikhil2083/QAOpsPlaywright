Feature: API order module

  Scenario: Create an order through API and verify it in UI
    Given I create an Ecommerce order through API
    When I open Ecommerce order history with the API token
    Then the API created order should be visible in order history
