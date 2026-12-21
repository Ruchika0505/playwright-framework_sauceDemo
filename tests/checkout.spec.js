// Checkout test covers the full purchase: add product, checkout, finish order.
const { test, expect } = require('../fixtures/customFixtures');
const usersData = require('../test-data/users.json');
const { getCheckoutCustomer } = require('../utils/helpers');

test.describe('Checkout functionality', () => {

  test('Verify user can complete the checkout process successfully', async ({ loggedInPage, inventoryPage, cartPage, checkoutPage }) => {
    const productName = usersData.product.name;
    const customer = getCheckoutCustomer(usersData.checkoutCustomer);

    // Step 1: Add a product and open the cart
    await inventoryPage.addProductToCart(productName);
    await inventoryPage.openCart();

    // Step 2: Start checkout from the cart
    await cartPage.proceedToCheckout();

    // Step 3: Enter customer details
    await checkoutPage.fillCustomerInformation(customer);

    // Step 4: Finish the order
    await checkoutPage.finishOrder();

    // Step 5: Verify the confirmation message
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
