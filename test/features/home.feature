Feature: PracticeSoftware Platform home page
    Scenario: Sort products from High to Low
    Given I am on the PracticeSoftware platform home page
    When I sort the price from High to Low
    Then I should see all items listed with decending price