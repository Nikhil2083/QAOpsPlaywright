Feature: Excel upload and download module

  Scenario: Download, update, and upload an Excel file
    Given I open the Excel upload download page
    When I download the Excel file
    And I update "Mango" price to "350"
    And I upload the updated Excel file
    Then the Mango row should contain price "350"
