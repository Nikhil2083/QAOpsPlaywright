const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');

Given('I login to the Ecommerce application with {string} and {string}', async function (username, password) {
  this.poManager = new POManager(this.page);
  this.loginPage = this.poManager.getLoginPage();
  await this.loginPage.goTo();
  await this.loginPage.validLogin(username, password);
});

When('I add {string} to the cart', async function (productName) {
  this.dashboardPage = this.poManager.getDashboardPage();
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();
});

Then('{string} should be displayed in the cart', async function (productName) {
  this.cartPage = this.poManager.getCartPage();
  await this.cartPage.VerifyProductIsDisplayed(productName);
});

When('I enter valid checkout details and place the order', async function () {
  await this.cartPage.Checkout();

  this.ordersReviewPage = this.poManager.getOrdersReviewPage();
  await this.ordersReviewPage.searchCountryAndSelect('ind', 'India');
  this.orderId = await this.ordersReviewPage.SubmitAndGetOrderId();
});

Then('the placed order should be present in order history', async function () {
  await this.dashboardPage.navigateToOrders();
  this.ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await this.ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(this.orderId.includes(await this.ordersHistoryPage.getOrderId())).toBeTruthy();
});
