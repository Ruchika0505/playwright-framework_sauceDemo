// InventoryPage holds locators and actions for the product listing page.
class InventoryPage {
  constructor(page) {
    this.page = page;

    this.pageTitle = page.getByText('Products', { exact: true });
    this.productItems = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  // Returns the product card that contains the given product name
  getProductCard(productName) {
    return this.productItems.filter({ hasText: productName });
  }

  // Clicks "Add to cart" for a product
  async addProductToCart(productName) {
    await this.getProductCard(productName)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  // Opens the shopping cart page
  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
