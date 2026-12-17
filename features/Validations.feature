Feature: Popup and validation module

  Scenario: Hide text, accept alert, and validate iframe content
    Given I open the Automation Practice page
    Then the displayed text should be visible
    When I hide the displayed text
    Then the displayed text should be hidden
    When I confirm the alert
    And I hover over the mouse hover option
    And I open the first All Access plan in the iframe
    Then the iframe plan text should be visible

  Scenario: Switch to a child window and extract the domain
    Given I open the practice login page
    When I open the child document window
    Then I should copy the domain from the child window
