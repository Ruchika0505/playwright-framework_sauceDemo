// Custom fixtures extend Playwright's built-in "test" object.
// A fixture prepares something a test needs (a page object, a logged-in session).
// Code before "await use(...)" is setup; code after it is cleanup.
const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

const test = base.extend({
  // Each test that asks for "loginPage" gets a new LoginPage object
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // Logged-in fixture: logs in before the test body runs.
  // Tests that need an authenticated session simply ask for "loggedInPage".
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    // await loginPage.login(process.env.STANDARD_USERNAME, process.env.PASSWORD);
    await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD)
    await use(page);
  },
});

module.exports = { test, expect };
