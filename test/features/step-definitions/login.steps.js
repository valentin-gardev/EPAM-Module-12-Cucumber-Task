const { Given, When, Then } = require("@wdio/cucumber-framework");
const { expect } = require("chai");

const LoginPage = require("../../pageObjects/pages/login.page");
const loginPage = new LoginPage();

Given("I am on the PracticeSoftware platform login page", async () => {
  await loginPage.openLoginPage();
});

When(
  "I enter {string} as username and {string} as password",
  async (username, password) => {
    await loginPage.components.emailContainter.setValue(username);
    await loginPage.components.passwordContainter.setValue(password);
  },
);

When("I click the login button", async () => {
  await loginPage.components.loginButton.click();
});

Then("I should see {string} in the header", async (expectedName) => {
  const headerName = await $('[data-test="nav-menu"]');
  const headerNameText = await headerName.getText();
  expect(headerNameText).to.include(expectedName);
});

Then("I should see {string} error message", async (errorMessage) => {
  const textError = await loginPage.components.allertWindow.getText();
  expect(textError).to.include(errorMessage);
});
