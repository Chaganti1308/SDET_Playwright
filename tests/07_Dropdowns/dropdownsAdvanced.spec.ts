import {test,expect} from '@playwright/test';

const baseURL = 'https://opensource-demo.orangehrmlive.com/'
test.describe('Orange HRM - Bootstrap dropdowns', () => {
    test.beforeEach(async({page}) => {
        await page.goto(baseURL);
        await expect(page.getByAltText('company-branding')).toBeVisible();

        
    });

    test('Login to Orange HRM', async({page}) => {
        // Login to HRM
        // locate username, password, Login
        const username = page.getByPlaceholder('Username', { exact: true });
        const password = page.getByPlaceholder('Password', { exact: true });
        const loginBtn = page.getByRole('button', { name: /Login/i });

        await username.fill('Admin');
        await password.fill('admin123');
        await loginBtn.click();

        // Locate & click on PIM
        const PIMModule = page.getByRole('link',{name:'PIM'});
        await PIMModule.click();

        // locate Job Title Dropdown
        const jobTitleEle = page.locator('form i').nth(2);
        await jobTitleEle.click();

        // dropdown visibility check
        await expect(page.locator("div[role='listbox'] span")).toBeVisible();
        
        // locate the dropdown
        const jobTitleDropDownOptions =  page.locator("div[role='listbox'] span");

        //count of dropdown options
        const count = await jobTitleDropDownOptions.count();
        console.log('No of fropdown options', count);

        //get all text contents
        const opptionsText = jobTitleDropDownOptions.allTextContents();
        console.log('DRopdown options : ', opptionsText);
        
        

        
        

    })

})