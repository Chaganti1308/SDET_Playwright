import {test,expect} from '@playwright/test';

test('Verify Page Title', async({page}) => {

    // url
    await page.goto('https://demowebshop.tricentis.com/');

    //page title
    const pageTitle = await page.title();

    // assertion
    await expect(page).toHaveTitle(pageTitle);
})