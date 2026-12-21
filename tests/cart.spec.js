// Cart tests check that a product can be added to and removed from the cart.
const { test, expect } = require('../fixtures/customFixtures');
const usersData = require('../test-data/users.json');

test.describe('Cart functionality', () => {

  test('Verify user can add a product to the cart and remove it', async ({ loggedInPage, inventoryPage, cartPage }) => {
    const productName = usersData.product.name;

    // Add the product: the cart badge shows 1
    await inventoryPage.addProductToCart(productName);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Open the cart: the product is listed there
    await inventoryPage.openCart();
    await expect(cartPage.getCartItem(productName)).toBeVisible();

    // Remove the product: it disappears from the cart
    await cartPage.removeItem(productName);
    await expect(cartPage.getCartItem(productName)).toHaveCount(0);
  });
});
