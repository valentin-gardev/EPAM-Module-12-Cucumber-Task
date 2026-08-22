import { $, $$ } from "@wdio/globals";
import { ChainablePromiseElement, ChainablePromiseArray } from "webdriverio";

export default class HomePageComponents {
  public readonly sortProducts: ChainablePromiseElement;
  public readonly productContainersPrice: ChainablePromiseArray;

  constructor() {
    this.sortProducts = $("[data-test='sort']");
    this.productContainersPrice = $$('.container [data-test="product-price"]');
  }
}
