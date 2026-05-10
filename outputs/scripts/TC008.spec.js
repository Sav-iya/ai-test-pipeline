**Page Object Class (LoginPage.js)**
```javascript
// Import required modules
import { url } from 'jsdom';
const { element, expect } = require('@playwright/test');

class LoginPage {
  // Locators for the page elements
  get loginButton => '#login-button';
  get emailInput => '#email-input';
  get passwordInput => '#password-input';
  get submitButton => '#submit-button';

  async clickLoginButton() {
    await element(this.loginButton).click();
  }

  async enterEmail(email) {
    await element(this.emailInput).fill(email);
  }

  async enterPassword(password) {
    await element(this.passwordInput).fill(password);
  }

  async submitForm() {
    await element(this.submitButton).click();
  }
}

module.exports = new LoginPage();
```

**Test Spec File (login.spec.js)**
```javascript
// Import required modules
import { test, expect } from '@playwright/test';
import LoginPage from './LoginPage';

// Test class for login functionality
class LoginTest {
  #loginPage;

  async setup() {
    this.#loginPage = new LoginPage();
  }

  // Test case for failed Google login with invalid credentials
  @test({ name: 'Failed Google Login (invalid credentials)' })
  async testFailedGoogleLogin() {
    await this.setup();

    // Open the mobile app's login screen
    await browser.newContext().newPage().goto('https://example.com/login');

    // Click on the Google login button
    await this.#loginPage.clickLoginButton();

    // Enter incorrect Google credentials
    await this.#loginPage.enterEmail('invalid_email@example.com');
    await this.#loginPage.enterPassword('wrong_password');

    // Submit the form
    await this.#loginPage.submitForm();

    // Verify that an error message is displayed
    await expect(element('#error-message')).toBeVisible();
  }
}

export default LoginTest;
```
In the above code blocks:

*   The `LoginPage` class has locators for the login button, email input field, password input field, and submit button. It also has methods to perform actions on these elements.
*   The `LoginTest` class has a test method that tests the failed Google login functionality with invalid credentials. The test follows the specified steps:

    *   Opens the mobile app's login screen.
    *   Clicks on the Google login button.
    *   Enters incorrect Google credentials (email and password).
    *   Submits the form.
    *   Verifies that an error message is displayed on the page.