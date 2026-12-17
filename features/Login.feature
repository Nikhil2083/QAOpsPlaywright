Feature: Login module

  Scenario: Successful ecommerce login
    Given I open the Ecommerce login page
    When I enter Ecommerce username "nikhilguravnkil1@gmail.com" and password "Nikhil@123"
    And I submit the Ecommerce login
    Then the Ecommerce product page should be visible

  Scenario: Invalid login displays an error
    Given I open the practice login page
    When I enter practice username "rahulshettyacademy2" and password "Learning@830$3mK2"
    And I submit the practice login
    Then the practice login error should contain "Incorrect"

  Scenario: Valid practice login displays products
    Given I open the practice login page
    When I enter practice username "rahulshettyacademy" and password "Learning@830$3mK2"
    And I submit the practice login
    Then the practice products should be visible
