Feature: PracticeSoftware Platform productpage
    Scenario: Adding item to favorites while not logged in
    Given I am on the PracticeSoftware home page
    And I am not logged in
    When I select a product
    And I attempt to add it to favorites
    Then a deny message should be displayed