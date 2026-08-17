const { Given, When, Then } = require("@wdio/cucumber-framework");
const { expect } = require("chai");

const homePageComponents = require("../../pageObjects/pages/home.page");
const homePage = new homePageComponents();

Given("I am on the PracticeSoftware platform home page", async () => {
  await homePage.openHomePage();
});
When("I sort the price from High to Low", async () => {
  const firstItem = await $('.container [data-test="product-price"]');
  const firstItemOriginalPrice = await firstItem.getText();

  const selectDropdown = await $(".form-select");
  await selectDropdown.selectByVisibleText("Price (High - Low)");

  await browser.waitUntil(
    async () => {
      return (await firstItem.getText()) !== firstItemOriginalPrice;
    },
    {
      timeout: 5000,
      timeoutMsg: "Product list has not updated after sorting",
      interval: 500,
    },
  );
  await browser.pause(1000);
});

Then("I should see all items listed with decending price", async () => {
  const products = await $$('.container [data-test="product-price"]');
  const priceArr = [];

  for (const item of products) {
    const priceText = await item.getText();
    const priceNum = parseFloat(priceText.replace("$", ""));
    priceArr.push(priceNum);
  }

  const sortedItems = [...priceArr].sort(function (a, b) {
    return b - a;
  });
  expect(priceArr).to.deep.equal(sortedItems);
});
