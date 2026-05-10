**Page Object Class (locator.js)**
```javascript
class LoginScreen {
  get emailInput() {
    return '#email';
  }

  get passwordInput() {
    return '#password';
  }

  get loginButton() {
    return '#login-button';
  }

  get errorMessage() {
    return '.error-message';
  }
}

export default new LoginScreen();
```
**Test Spec File (test.js)**
```javascript
const playwright = require('playwright');
const loginScreen = require('./locator');

(async () => {
  let browser;
  let page;

  // Launch the browser and navigate to the login screen
  async function setupBrowser() {
    browser = await playwright.chromium.launch();
    page = await browser.newPage();
    await page.goto('https://example.com/login');
  }

  // Perform test steps
  async function performTestSteps() {
    const email = 'invalid-email@example.com';
    const password = 'invalid-password';

    // Enter invalid email address and password
    await page.fill(loginScreen.emailInput, email);
    await page.fill(loginScreen.passwordInput, password);

    // Click the login button
    await page.click(loginScreen.loginButton);

    // Wait for the error message to appear
    await page.waitForSelector(loginScreen.errorMessage, { state: 'visible' });
  }

  async function teardownBrowser() {
    browser.close();
  }

  describe('Invalid Email/Password', () => {
    beforeAll(async () => {
      await setupBrowser();
    });

    afterAll(async () => {
      await teardownBrowser();
    });

    it('Should display an error message when credentials are invalid', async () => {
      await performTestSteps();

      // Assert that the error message is visible
      const errorMessage = await page.$eval(loginScreen.errorMessage, (el) => el.textContent);
      expect(errorMessage).toBe('Invalid email or password');

      console.log('Test passed!');
    });

    it('Should not display an error message when credentials are valid', async () => {
      // Enter valid email address and password
      const validEmail = 'valid-email@example.com';
      await page.fill(loginScreen.emailInput, validEmail);
      await page.fill(loginScreen.passwordInput, 'valid-password');

      // Click the login button
      await page.click(loginScreen.loginButton);

      // Wait for the error message to appear
      await page.waitForSelector(loginScreen.errorMessage, { state: 'hidden' });

      console.log('Test passed!');
    });
  });
})();
```
In this script:

*   We create a `LoginScreen` class with locators for the email input, password input, login button, and error message.
*   In the test spec file (`test.js`), we use `playwright.chromium.launch()` to launch the browser and navigate to the login screen.
*   We define two test cases: one for invalid email/password credentials and another for valid credentials. The first test case fills in the invalid credentials, clicks the login button, and waits for the error message to appear before asserting its presence.
*   Finally, we use `beforeAll` and `afterAll` hooks to ensure that the browser is launched and closed properly.

You can run this script using Node.js: `node test.js`. Make sure to replace `'https://example.com/login'` with your actual login URL.