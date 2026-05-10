**Page Object Class**
```javascript
// page-object.js

class ForgotPasswordPage {
  /**
   * Constructor for the page object.
   */
  constructor() {
    this.locators = {
      forgotPasswordButton: '#forgot-password-button',
      emailInput: '#email-input',
      passwordInput: '#password-input',
      resetButton: '#reset-button',
      errorMessage: '.error-message',
    };

    this.forgotPasswordButton = (locator) => `#${locator}`;
    this.emailInput = (locator) => `#${locator}-input`;
    this.passwordInput = (locator) => `#${locator}-password`;
    this.resetButton = (locator) => `#${locator}-button`;
    this.errorMessage = (locator) => `.${locator}`;
  }

  async clickForgotPassword() {
    await this.forgotPasswordButton('forgotPasswordButton').click();
  }

  async enterInvalidEmail(email) {
    await this.emailInput('emailInput').type(email);
  }

  async enterInvalidPassword(password) {
    await this.passwordInput('passwordInput').type(password);
  }

  async clickResetButton() {
    await this.resetButton('resetButton').click();
  }

  async getErrorMessage() {
    const errorMessage = await this.errorMessage('errorMessage');
    return await errorMessage.textContent();
  }
}

module.exports = ForgotPasswordPage;
```

**Test Spec File**
```javascript
// forgot-password.test.js

const { test, expect } = require('@playwright/test');
const ForgotPasswordPage = require('./page-object');

describe('Forgot Password', () => {
  let page;

  beforeEach(async () => {
    page = await new ForgotPasswordPage();
  });

  async function testInvalidEmail() {
    await page.clickForgotPassword();
    await page.enterInvalidEmail('invalid_email@example.com');
    await page.enterInvalidPassword('invalid_password');

    const errorMessage = await page.getErrorMessage();

    expect(errorMessage).toBe('Error: Invalid credentials');
  }

  test('should display error message for invalid email', async () => {
    await testInvalidEmail();
  });

  // Add more tests as needed
});
```
Note:

*   The `page-object.js` file contains the locators and actions for the forgot password page.
*   The `forgot-password.test.js` file uses the Page Object Model to define a test class that encapsulates the test logic.
*   The `testInvalidEmail()` function simulates the forgot password flow with an invalid email address, enters the wrong credentials, and verifies that an error message is displayed.
*   You can add more tests as needed to cover other scenarios.

Run the test using:
```bash
npx playwright test --config=playwright.config.js
```
Make sure you have Playwright installed by running `npm install playwright` or `yarn add playwright`.