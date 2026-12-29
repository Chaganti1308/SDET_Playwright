// /*
// Responsibilities
// Open the Login dialog
// Enter the username
// Enter the password
// Click the Login button
// */

// import {test, expect} from '@playwright/test';

// export class LoginPage {
//     constructor(page){
//         this.page = page;
//         this.loginLink = page.locator('#login2');
//         this.loginUsernameInput = page.locator("#loginusername");
//         this.loginPasswordInput = page.locator("#loginpassword");
//         this.loginBtn = page.getByRole('button', { name: 'Log in' });
//     }

//     async navigateToLoginLink(){
//         await expect(this.loginLink).toBeVisible();
//         await this.loginLink.click();
//     }

//     async fillLoginUsername(loginUsername){
//         await this.loginUsernameInput.clear();
//         await this.loginUsernameInput.fill(loginUsername);
//     }

//     async fillLoginPassword(loginPassword){
//         await this.loginPasswordInput.clear();
//         await this.loginPasswordInput.fill(loginPassword);
//     }

//     async clickLoginBtn(){
//         await this.loginBtn.click();
//     }

//     async login(loginUsername,loginPassword){
//         await this.navigateToLoginLink();
//         await this.fillLoginUsername(loginUsername);
//         await this.fillLoginPassword(loginPassword);
//         await this.clickLoginBtn();
//     }

//     // validate username value and password value
//     async getUsernameValue(){
//         return await this.loginUsernameInput.inputValue();
//     }
//     async getPasswordValue(){
//         return await this.loginPasswordInput.inputValue();
//     }

// }

import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  
// Define properties
//   private readonly page: Page;
//   private readonly loginLink: Locator;
//   private readonly usernameInput: Locator;
//   private readonly passwordInput: Locator;
//   private readonly loginButton: Locator;

// Initialize page context and elements
  constructor(page) {
    this.page = page;
    this.loginLink = this.page.locator('#login2');
    this.usernameInput = this.page.locator('#loginusername');
    this.passwordInput = this.page.locator('#loginpassword');
    this.loginButton = this.page.locator('button:has-text("Log in")');
  }

// Create reusable user actions

  // Navigation
  async navigateToLogin() {
    await this.loginLink.click();
  }

  // Verification methods
  async verifyLoginLinkVisible() {
    await expect(this.loginLink).toBeVisible();
  }

  async verifyLoginButtonEnabled() {
    await expect(this.loginButton).toBeEnabled();
  }

  // Input methods
  async fillUsername(username) {
    await this.usernameInput.clear();
    await this.usernameInput.fill(username);
  }

  async fillPassword(password) {
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
  }

  // Action methods
  async submitLogin() {
    await this.loginButton.click();
  }

  // Composite methods
  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.submitLogin();
  }

  // Helper methods
  async getUsernameValue() {
    return await this.usernameInput.inputValue();
  }

  async getPasswordValue() {
    return await this.passwordInput.inputValue();
  }
}

