import {test, expect} from '@playwright/test';
import path from 'node:path';

test('Capture the screenshot', async({page}) => {
    await page.goto('https://www.google.com/');
    await page.screenshot({path : 'D:\\Neeharika Chaganti\\SDET - PW\\tests\\Practice_Playwright\\Screenshots\\Google_Home_Page.png', fullPage : true });
})