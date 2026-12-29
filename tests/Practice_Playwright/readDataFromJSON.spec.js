import {test,expect} from '@playwright/test';
const loginData = require('../../testData/loginData.json');

test('read data from JSON', async({page}) => {
    await page.goto('url');

    await page.locator('').fill(loginData.validUser.username);
    await page.locator('').fill(loginData.validUser.password);
    await page.locator('').click();
    
})


