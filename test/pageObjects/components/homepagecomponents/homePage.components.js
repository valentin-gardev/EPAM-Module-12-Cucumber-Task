class homePageComponents {
  constructor() {
    this.sortProducts = $("[data-test='sort']");
    this.productContaintersPrice = $$('.container [data-test="product-price"]');
  }
}

module.exports = homePageComponents;
