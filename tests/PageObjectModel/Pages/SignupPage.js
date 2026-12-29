// /*
// Responsibilities
// Open the Sign Up dialog
// Enter username
// Enter password
// Submit the registration form
// */

// import {test, expect} from '@playwright/test';

// export class SignupPage {

//     // define properties FOT ts
//     // private readonly page : page;
//     // private readonly signUpLink : Locator;
//     // private readonly userNameInput : Locator;
//     // private readonly passwordInput : Locator;
//     // private readonly signUpButton : Locator;

//     constructor(page){
//         this.page = page;
//         this.signUpLink = this.page.getByRole('link', { name: 'Sign up' });
//         this.userNameInput = this.page.getByRole('textbox', { name: 'Username:' });
//         this.passwordInput = this.page.getByLabel('Password:', { exact: true });
//         this.signUpButton = this.page.getByRole('button', { name: 'Sign up' });
//     }

//     // reuable action methods
//     async navigateToSignUpLink(){
//         await this.signUpLink.click();
//     }

//     async enterSignupUserName(username){
//         await this.userNameInput.clear();
//         await this.userNameInput.fill(username);
//     }

//     async enterSignupPassword(password){
//         await this.passwordInput.clear();
//         await this.passwordInput.fill(password);
//     }

//     async clickSubmitBtn(){
//         await this.signUpButton.click();
//     }

//     async signup(username, password){
//         await this.navigateToSignUpLink();
//         await this.enterSignupUserName(username);
//         await this.enterSignupPassword(password);

//         const dialogBoxPromise = this.page.waitForEvent('dialog');
//         await this.clickSubmitBtn();

//         const dialog = await dialogBoxPromise;
//         const dialogmessage = dialog.message();
//         await dialog.accept();

//         return dialogmessage;
//     }
    
// }

import { Page, Locator } from '@playwright/test';

export class SignUpPage {

    // Define properties
    // private readonly page: Page;
    // private readonly signUpLink: Locator;
    // private readonly usernameInput: Locator;
    // private readonly passwordInput: Locator;
    // private readonly signUpButton: Locator;

    // Initialize page context and elements
    constructor(page) {
        this.page = page;
        this.signUpLink = this.page.locator('#signin2');
        this.usernameInput = this.page.locator('#sign-username');
        this.passwordInput = this.page.locator('#sign-password');
        this.signUpButton = this.page.locator('div.modal-footer button:has-text("Sign up")');
    }

    // Create reusable user actions
    async navigateToSignUp() {
        await this.signUpLink.click();
    }

    async fillUsername(username) {
        await this.usernameInput.clear();
        await this.usernameInput.fill(username);
    }

    async fillPassword(password) {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    async submitSignUp() {
        await this.signUpButton.click();
    }

    async signUp(username,password){
        await this.navigateToSignUp();
        await this.fillUsername(username);
        await this.fillPassword(password);

        const dialogPromise = this.page.waitForEvent('dialog');
        await this.submitSignUp();

        const dialog = await dialogPromise;
        const message = dialog.message();
        await dialog.accept();

        return message;
    }


}
