// Inventory tests check the product listing page after login.
const { test, expect } = require('../fixtures/customFixtures');

test.describe('Inventory page', () => {

  test('Verify inventory page displays products after successful login', async ({ loggedInPage, inventoryPage }) => {
    // The loggedInPage fixture has already logged the user in
    await expect(inventoryPage.pageTitle).toBeVisible();

    // At least one product card is shown
    await expect(inventoryPage.productItems.first()).toBeVisible();

    // SauceDemo shows 6 products to a standard user
    await expect(inventoryPage.productItems).toHaveCount(6);
  });
});
