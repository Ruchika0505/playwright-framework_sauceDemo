// Login tests. Data-driven tests run the same steps once for each data set in users.json.

const { test, expect } = require('../fixtures/customFixtures');
const usersData = require('../test-data/users.json');

test.describe('Login functionality', () => {

  test('Verify login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(usersData.validUser.username, usersData.validUser.password);

    // After a successful login the URL changes to the inventory page
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Verify login with locked out user shows an error', async ({ loginPage }) => {
    const data = usersData.lockedOutScenario;
    await loginPage.goto();
    await loginPage.login(data.username, data.password);

    await expect(loginPage.errorMessage).toContainText(data.expectedError);
  });

  // Data-driven: one test for each invalid username
  for (const data of usersData.invalidUsernames) {
    test(`Verify login with invalid username "${data.username}"`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage).toContainText(data.expectedError);
    });
  }

  // Data-driven: one test for each invalid password
  for (const data of usersData.invalidPasswords) {
    test(`Verify login with invalid password "${data.password}"`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage).toContainText(data.expectedError);
    });
  }

  // Data-driven: one test for each empty-field combination
  for (const data of usersData.emptyFieldScenarios) {
    test(`Verify login with empty fields: user="${data.username}" password="${data.password}"`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage).toContainText(data.expectedError);
    });
  }
});
