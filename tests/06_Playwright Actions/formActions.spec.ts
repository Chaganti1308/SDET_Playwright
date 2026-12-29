import { test, expect } from '@playwright/test';

const baseURL = 'https://sdetqa.vercel.app/autoplay';


test.describe("Form Actions", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(baseURL)
    })

    test("1.Page load Validation", async ({ page }) => {
        console.log('Page loaded successfully');
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay');

        const titleText = page.getByText('AutoPlay', { exact: true });
        await expect(titleText).toBeVisible();
        await expect(titleText).toHaveText('AutoPlay');

    })
    test("2. Input Fields Validation", async ({ page }) => {
        const fullNameInput = page.getByRole('textbox', { name: 'Full name' });
        const emailInput = page.getByRole('textbox', { name: 'Email' });
        const phoneInput = page.getByRole('textbox', { name: 'Phone' });
        const addressInput = page.getByRole('textbox', { name: 'Address' });

        // fullname input field validations
        await expect(fullNameInput).toBeVisible();
        await expect(fullNameInput).toBeEnabled();
        await expect(fullNameInput).toHaveAttribute('maxlength', '15');
        await fullNameInput.fill('John Canedy');
        await expect(fullNameInput).toHaveValue('John Canedy');

        // email input field validations
        await expect(emailInput).toBeVisible();
        await expect(emailInput).toBeEnabled();
        await emailInput.fill('tester@example.com');
        await expect(emailInput).toHaveValue('tester@example.com');

        // phone input field validations
        await expect(phoneInput).toBeVisible();
        await expect(phoneInput).toBeEnabled();
        await phoneInput.fill('+91 1234567898');
        await expect(phoneInput).toHaveValue('+91 1234567898');

        //address input field validations
        await expect(addressInput).toBeVisible();
        await expect(addressInput).toBeEnabled();
        await addressInput.fill('123\n Main st\n, Hyderabad\n India');
        await expect(addressInput).toHaveValue('123\n Main st\n, Hyderabad\n India');


    })

    test('3. Radio Button Validation', async ({ page }) => {
        const maleRadioButton = page.getByLabel('Male', { exact: true });
        const femaleRadioButton = page.getByLabel('Female', { exact: true });

        await expect(maleRadioButton).toBeVisible();
        await expect(maleRadioButton).toBeEnabled();
        await expect(femaleRadioButton).toBeVisible();
        await expect(femaleRadioButton).toBeEnabled();
        await maleRadioButton.isChecked();
        await maleRadioButton.check();
        await expect(maleRadioButton).toBeChecked();
        await expect(femaleRadioButton).not.toBeChecked();
    })

    test('4. Checkbox Validation', async ({ page }) => {
        const allDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        /*
        const allCheckboxes = allDays.map(day => page.getByLabel(day, {exact: true }));
        for (const checkbox of allCheckboxes){
            await expect(checkbox).toBeVisible();
            await expect(checkbox).toBeEnabled();
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }
        */  
        const checkbox = (day : any) => page.getByRole('checkbox', { name: day, exact: true });
        

        // Validate and select Sunday
        const sunday = checkbox('Sun');
        await expect(sunday).toBeVisible();
        await expect(sunday).toBeEnabled();
        await sunday.check();
        await expect(sunday).toBeChecked();

        // Select all checkboxes
        const allCheckBoxes = allDays.map(checkbox);

        for (const check of allCheckBoxes) {
            await expect(check).toBeVisible();
            await expect(check).toBeEnabled();
            await check.check();
            await expect(check).toBeChecked();
        }

        // Uncheck Friday, Saturday and Sunday
        const lastThreedays = ['Fri', 'Sat', 'Sun']
        for (const day of lastThreedays) {
            const check = checkbox(day);
            await check.uncheck();
            await expect(check).not.toBeChecked();
        }

        // Toggle all checkboxes, Check -> Unchecked , Unchecked -> Checked
        for (const check of allCheckBoxes) {
            // await check.setChecked(true);
            // await expect(check).toBeChecked();

            // await check.setChecked(false);
            // await expect(check).not.toBeChecked();

            // await check.setChecked(true);
            // await expect(check).toBeChecked();

            if(await check.isChecked()){
                await check.uncheck();
                await expect(check).not.toBeChecked();
            } else { 
                await check.check();
                await expect(check).toBeChecked();
            }
        }

        // Select checkboxes by index: Tue, Thu, Sun
        const dayIndexes = [1, 3, 6]
        for (const index of dayIndexes) {
            await allCheckBoxes[index].check();
            await expect(allCheckBoxes[index]).toBeChecked();
        }

        // Select Friday using its label
        const friday = page.getByLabel('Fri', { exact: true });
        await friday.uncheck();
        await friday.check();
        await expect(friday).toBeChecked();
    });

    test('5. Submit Button Validation', async ({ page }) => {
        const submitBtn = page.getByRole('button', { name: 'Submit' }).first(); // captures first submit btn
        await expect(submitBtn).toBeVisible();
        await submitBtn.click();
        await expect(submitBtn).toBeEnabled();
        
    })
    test('6. Additional Test Field level Functional Validation', async ({ page }) => {
        const fullNameInput = page.getByLabel('Full name');
        const emailInput = page.getByLabel('Email');
        const phoneInput = page.getByLabel('Phone');
        const addressInput = page.getByLabel('Address');
        const submitBtn = page.getByRole('button', { name: 'Submit' }).first(); // captures first submit btn
        const errorMsg = page.locator('#formErrors');

        await fullNameInput.fill('');
        await emailInput.fill('');
        await phoneInput.fill('');
        await addressInput.fill('');

        await submitBtn.click();
        await expect(errorMsg).toBeVisible();
        await expect(errorMsg).toContainText('Please fix the following:');
    })

    test('7. Email Validation', async ({ page }) => {
        const emailInput = page.getByLabel('Email');
        const submitBtn = page.getByRole('button', { name: 'Submit' }).first(); // captures first submit btn
        const errorMsg = page.locator('#formErrors');
        await emailInput.fill('testexample.com');
        await submitBtn.click();

        await expect(errorMsg).toBeVisible();
        await expect(errorMsg).toContainText('Please enter a valid email address.');
        
    })
    test('8. Full Name length validation', async ({ page }) => {
        const fullNameInput = page.getByLabel('Full name');
        await fullNameInput.fill('Neeharika Chaganti');
        await expect(fullNameInput).toHaveValue('Neeharika Chaga');
        await expect(fullNameInput).toHaveValue(/.{15}/);

    })
    test('9. Phone number validation', async ({ page }) => {
        const phoneInput = page.getByLabel('Phone');
        await phoneInput.fill('+9112AB31231312');
        await expect(phoneInput).toHaveValue(/^[^A-Za-z]*$/);

    })


    

})