Here are the two code blocks for the Playwright test script:

**Page Object Class**
```javascript
// page-object.js

class Page {
  constructor() {
    this.root = '/login';
    this.emailField = 'email';
    this.passwordField = 'password';
    this.forgotPasswordButton = '[data-test="forgot-password-button"]';
    this.resetLink = '[data-test="reset-link"]';

    this.locator = (selector) => `[data-test="${selector}"]`;
  }

  async openLoginPage() {
    await page.goto(this.root);
  }

  async clickForgotPasswordButton() {
    await page.click(this.forgotPasswordButton);
  }

  async enterEmailAndResetPassword(email, password) {
    await page.fill(this.emailField, email);
    await page.fill(this.passwordField, password);
  }

  async verifyResetLink() {
    const resetLink = await page.$(this.resetLink);
    return resetLink;
  }
}

export default Page;
```

**Test Spec File**
```javascript
// test-spec.js

import { Page } from './page-object';
const page = new Page();

describe('Valid Email/Reset Password', () => {
  beforeAll(async () => {
    await page.openLoginPage();
  });

  it('should receive a link to reset password via email', async () => {
    await page.clickForgotPasswordButton();
    const email = 'valid@example.com';
    const password = 'password123';

    // Verify the forgot password button is displayed
    const forgotPasswordButton = await page.$(Page.locator('forgot-password-button'));
    expect(forgotPasswordButton).not.toBeNull();

    // Enter valid email address and follow reset password instructions
    await page.enterEmailAndResetPassword(email, password);

    // Verify the reset link is generated and present on the screen
    const resetLink = await page.verifyResetLink();
    expect(resetLink).not.toBeNull();

    // Take note of the generated reset link for future reference
    console.log('Generated Reset Link:', await resetLink.getAttribute('href'));
  });
});
```
In this code:

*   We define a `Page` class with methods to navigate to the login page, click the forgot password button, enter email and password, and verify the generated reset link.
*   In the test spec file (`test-spec.js`), we create an instance of the `Page` class and use async/await to execute each step in the specified order. We verify that the expected result occurs after completing each action.