// CheckoutPage holds locators and actions for the checkout screens:
// your information, overview and complete.
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Step 1: Your Information
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });

    // Step 2: Overview
    this.finishButton = page.getByRole('button', { name: 'Finish' });

    // Step 3: Complete
    this.completeHeader = page.getByTestId('complete-header');
  }

  // Fills in the customer details and clicks Continue
  async fillCustomerInformation(customer) {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
    await this.continueButton.click();
  }

  // Clicks Finish on the overview page to place the order
  async finishOrder() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
