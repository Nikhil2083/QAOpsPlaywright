Feature: Screenshot module

  Scenario: Capture full page and element screenshots
    Given I open the Automation Practice page
    When I capture the full page screenshot
    And I capture the displayed text element screenshot
    Then the screenshot files should be created
