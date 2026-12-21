// CartPage holds locators and actions for the shopping cart page.
class CartPage {
  constructor(page) {
    this.page = page;

    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  // Returns the cart row that contains the given product name
  getCartItem(productName) {
    return this.cartItems.filter({ hasText: productName });
  }

  // Clicks "Remove" for a product in the cart
  async removeItem(productName) {
    await this.getCartItem(productName)
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  // Clicks Checkout to start the checkout process
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
