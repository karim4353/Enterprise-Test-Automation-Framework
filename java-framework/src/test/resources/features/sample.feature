
Feature: Example site title check

  Scenario: Title contains 'Example Domain'
    Given I open the example homepage
    When I check the title contains "Example Domain"
    Then I should see the text in the title
