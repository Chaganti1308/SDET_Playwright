// url -- https://sdetqa.vercel.app/pw-locators-demo-app

import {test,expect, Locator} from '@playwright/test';

test('Work with Playwright Built-in Locators', async({page}) => {

    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');

    // getByRole -- locate by explicit and implicit accessibility attributes.
    console.log("Get By Role");
    const projectsLink:Locator =  page.getByRole('link',{name:'Projects'});
    await expect(projectsLink).toBeVisible();
    await projectsLink.click();

    const signInBtn:Locator = page.getByRole('button',{name:'Sign In'});
    await expect(signInBtn).toBeVisible();
    await signInBtn.click(); 

    // getByText() - locate the element by visible text
    console.log("Get By Text");
    const textVisibilityCheck = page.getByText('Welcome, John! 👋',{exact:true});
    await expect(textVisibilityCheck).toBeVisible();


    // getByLabel() 
    console.log("Get By Label");
    const emailAdd = page.getByLabel('Email Address');
    await expect(emailAdd).toBeVisible();
    emailAdd.fill('neeharika@gmail.com');

    // getByPlaceholder()
    console.log("Get By Placeholder");
    const websiteAdderess = page.getByPlaceholder('https://your-site.com');
    await expect(websiteAdderess).toBeVisible();
    await websiteAdderess.fill('www.arnaventerprises.com');

    // getByAltText()
    console.log("Get By Alt Text");
    const imgAnt = page.getByAltText('Ant carrying food');
    await expect(websiteAdderess).toBeVisible();
    await imgAnt.click();

    //getByTitle()
    console.log("Get By Title");
    const testsPassedToday = page.getByTitle('Tests passed today');
    await expect(testsPassedToday).toBeVisible();
    console.log(await testsPassedToday.textContent());
    
    
})