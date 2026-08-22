const {
  default: HomePageComponents,
} = require("../components/homepagecomponents/homePage.components");

class HomePage {
  constructor() {
    this.components = new HomePageComponents();
  }

  async openHomePage() {
    await browser.url("https://practicesoftwaretesting.com");
  }
}

module.exports = HomePage;
