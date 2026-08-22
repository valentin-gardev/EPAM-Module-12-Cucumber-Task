const { Given, When, Then } = require("@wdio/cucumber-framework");

const homePageComponents = require("../../pageObjects/pages/home.page");
const homePage = new homePageComponents();

Given("I am on the PracticeSoftware home page", async () => {
  await homePage.openHomePage();
});
Given("I am not logged in", async () => {
  const signInHeader = await $('[data-test="nav-sign-in"]');
  await expect(signInHeader).toHaveText("Sign in", { trim: true });
});
When("I select a product", async () => {
  const cardItems = homePage.components.productContaintersPrice;
  await cardItems[0].waitForDisplayed();
  await cardItems[0].click();
});

When("I attempt to add it to favorites", async () => {
  await $('[data-test="add-to-favorites"]').click();
});

Then("a deny message should be displayed", async () => {
  const alertError = await $(".toast-top-right.toast-container");
  await expect(alertError).toBeDisplayed();
});

// await browser.url("https://practicesoftwaretesting.com/");
// // The items were not loading fast enough, so had to create a timer for them to wait being loaded
// await browser.waitUntil(
//   async () => {
//     const cards = await $$(".c
// ard");
//     return cards.length === 9;
//   },
//   {
//     timeout: 10000,
//     timeoutMsg: "Didnt not get all card items within 10 seconds",
//   },
// );
// await $(".card").waitForClickable({ timeout: 10000 });

// const cardItems = await $$(".card");
// await cardItems[0].waitForDisplayed();
// await cardItems[0].click();
// await $('.btn-group.mt-2 [data-test="add-to-favorites"]').click();

// const alertError = await $(".toast-top-right.toast-containter");
// expect(alertError).toBeDisplayed();
