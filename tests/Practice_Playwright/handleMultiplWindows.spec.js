import {test,expect, chromium} from '@playwright/test';

test('Launching multiple browsers', async({page}) => {
    const browser = await chromium.launch({headless : false});

    const context = await browser.newContext();

    const page1 = await context.newPage();
    await page1.goto('https://www.google.com/');

    const page2 = await context.newPage();
    await page2.goto('https://www.amazon.com/');

    const page3 = await context.newPage();
    await page3.goto('https://www.flipkart.com/');

    const allTabs = context.pages();

    console.log(allTabs.length);

    for(const tab of allTabs){
        console.log('URL:',tab.url());
        console.log('URL:',await tab.title());
        
    }
    
    await page1.bringToFront();
    await page2.bringToFront();
    await page3.bringToFront();
})