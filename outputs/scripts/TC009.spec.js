Here are the Playwright script code blocks for the specified test case:

**Page Object Class (googleLoginPage.js)**
```javascript
class GoogleLoginPage {
  // Locator for the Google login button
  get googleButtonLocator() {
    return '#login-button';
  }

  // Locator for the input field to enter username
  get usernameInputLocator() {
    return '#username-input';
  }

  // Locator for the input field to enter password
  get passwordInputLocator() {
    return '#password-input';
  }

  // Locator for the login button after entering credentials
  get loginButtonAfterCredentialsLocator() {
    return '.login-button-after-credentials';
  }

  // Locator for the error message area
  get errorMessageAreaLocator() {
    return '.error-message-area';
  }

  // Action to click on the Google login button
  async googleButtonClick() {
    await this.$('.google-login-icon').click();
  }

  // Action to enter incorrect username and password
  async enterIncorrectCredentials(username, password) {
    await this.$('input', this.usernameInputLocator).type(username);
    await this.$('input', this.passwordInputLocator).type(password);
  }

  // Action to click on the login button after entering credentials
  async loginButtonClick() {
    await this.$('button', this.loginButtonAfterCredentialsLocator).click();
  }

  // Expected error message
  get expectedErrorMessage() {
    return 'Invalid username or password';
  }
}
```

**Test Spec File (googleLogin.spec.js)**
```javascript
const { test, expect } = require('@playwright/test');
const GoogleLoginPage = require('./googleLoginPage');

test.describe('Error Handling on Google Login Failure', () => {
  let googleLoginPage;

  beforeEach(async () => {
    googleLoginPage = new GoogleLoginPage();
  });

  test('should display an error message when entering incorrect credentials', async ({ page }) => {
    await page.goto('https://example.com/login');
    await googleLoginPage.googleButtonClick();
    await googleLoginPage.enterIncorrectCredentials('invalidusername', 'invalidpassword');
    await googleLoginPage.loginButtonClick();

    const errorMessageArea = await googleLoginPage.$(googleLoginPage.errorMessageAreaLocator);
    const errorMessage = await errorMessageArea.innerText();

    expect(errorMessage).toContain(googleLoginPage.expectedErrorMessage);
  });
});
```
Note that you need to replace `'https://example.com/login'` with the actual URL of your app's login screen, and also make sure to adjust the locator paths according to your app's HTML structure.