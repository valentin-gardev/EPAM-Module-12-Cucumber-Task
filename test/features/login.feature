Feature: PracticeSoftware Platform Login
    Scenario: Successful login with valid credentials
    Given I am on the PracticeSoftware platform login page
    When I enter "customer@practicesoftwaretesting.com" as username and "welcome01" as password
    And I click the login button
    Then I should see "Jane Doe" in the header

    Scenario: Un-successful user login with wrong password
    Given I am on the PracticeSoftware platform login page
    When I enter "customer@practicesoftwaretesting.com" as username and "welcome02" as password
    And I click the login button
    Then I should see "Invalid email or password" error message