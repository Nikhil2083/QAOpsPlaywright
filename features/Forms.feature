Feature: Form module

  Scenario: Submit the angular practice form
    Given I open the angular practice form
    When I select the ice cream checkbox
    And I select the employed option
    And I select gender "Female"
    And I enter form password "abc123"
    And I submit the angular form
    Then the success message should be visible

  Scenario: Select and submit practice UI controls
    Given I open the practice login page
    When I enter practice username "rahulshettyacademy" and password "Learning@830$3mK2"
    And I select the consultant dropdown option
    And I select the User radio button
    And I accept the radio button popup
    And I check and uncheck the terms checkbox
    Then the blinking documents link should be visible
