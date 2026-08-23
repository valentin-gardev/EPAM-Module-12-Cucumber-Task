import { ChainablePromiseElement } from "webdriverio";
import { $, $$ } from "@wdio/globals";

export default class loginPageComponents {
  get emailContainter(): ChainablePromiseElement {
    return $('.mb-3 [data-test="email"]');
  }

  get passwordContainter(): ChainablePromiseElement {
    return $('.mb-3 [data-test="password"]');
  }

  get loginButton(): ChainablePromiseElement {
    return $('.mb-3 [data-test="login-submit"]');
  }

  get allertWindow(): ChainablePromiseElement {
    return $('[data-test="login-error"]');
  }
}
