Here are the two code blocks for the Playwright test script:

**Page Object Class (login-page-object.js)**
```javascript
const { page } = require('../page'); // Assuming you have a separate file for Page class

class LoginPage {
  constructor(page) {
    this.page = page;
    this.locators = {
      emailInput: 'input[name="email"]',
      passwordInput: 'input[name="password"]',
      loginButton: '[data-test="login-button"]',
    };
  }

  async enterEmail(email) {
    await this.page.fill(this.locators.emailInput, email);
  }

  async enterPassword(password) {
    await this.page.fill(this.locators.passwordInput, password);
  }

  async clickLogin() {
    await this.page.click(this.locators.loginButton);
  }

  async verifyLoggedIn() {
    // Assuming you have a test assertion to verify logged in state
    const isLoggedIn = await this.page.evaluate(() => window.localStorage.getItem('token') !== null);
    expect(isLoggedIn).toBe(true);
  }
}

module.exports = LoginPage;
```

**Test Spec File (login.spec.js)**
```javascript
const playwright = require('playwright');
const LoginPage = require('./login-page-object');

const TEST_EMAIL = 'test@example.com';
const TEST_PASSWORD = 'password123';

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage();

  // Create a new LoginPage instance
  const loginPage = new LoginPage(page);

  try {
    // Open the mobile app's login screen
    await page.goto('https://your-app-url.com/login');

    // Enter valid email address and password
    await loginPage.enterEmail(TEST_EMAIL);
    await loginPage.enterPassword(TEST_PASSWORD);

    // Click the login button
    await loginPage.clickLogin();

    // Verify logged in state
    await loginPage.verifyLoggedIn();
  } catch (error) {
    console.error('Test failed:', error.message);
  }

  browser.close();
})();
```
In this script, we create a `LoginPage` class that encapsulates the locators and actions for the login page. We then use this page object in our test spec file to perform the desired actions.

Please note that you need to replace `'https://your-app-url.com/login'` with the actual URL of your app's login screen, and also implement the `verifyLoggedIn` method according to your specific requirements (e.g., using a test assertion library like Jest).