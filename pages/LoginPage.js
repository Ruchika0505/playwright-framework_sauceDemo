// LoginPage holds every locator and action for the SauceDemo login screen.
class LoginPage {
  // The constructor receives the Playwright "page" object
  constructor(page) {
    this.page = page;

    // Locators: how Playwright finds elements on the page
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  // Opens the login page using baseURL from playwright.config.js
  async goto() {
    await this.page.goto('/');
  }

  // Types the username and password, then clicks Login
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
