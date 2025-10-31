
Feature: WebdriverIO Example

  Scenario: Title contains Example Domain
    Given I open the example homepage
    Then the title should contain "Example Domain"
