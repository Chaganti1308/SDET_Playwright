/*
Absolute XPath - Starts with Root node html.
Relative Xpath - starts with //(double slash)
                //@tagname[@attribute='value']
*/
import {test, expect} from '@playwright/test';

const URL = 'https://demowebshop.tricentis.com/';

test.beforeEach(async ({ page }) => {
    await page.goto(URL);
});

test.describe('XPath Locators', () =>{
    test('1. Logo is visible or not', async({page}) => {
        const logo = page.locator("//img[@alt='Tricentis Demo Web Shop']");
        await expect(logo).toBeVisible();

    });
    test('2. Check titles having "Computetr" in the products', async({page}) => {
        const productTitle = page.locator("//h2/a[contains(@href,'computer')]");
        const productTitleCount = await productTitle.count();
        console.log('No of products having "Computer" in their title is : ' + productTitleCount)
        expect(productTitleCount).toBeGreaterThan(0);
        // single text content
        console.log('First product title is : ' + await productTitle.first().textContent());
        console.log('last product title is : ' + await productTitle.last().textContent());
        console.log('nth(2) product title is : ' + await productTitle.nth(2).textContent());
        
        // multiple text contents
        console.log('All products titles are : ' + await productTitle.allTextContents());

    });

    test('3. XPath with Starts with function', async ({page}) => {
        const buildingProducts = page.locator("//h2/a[starts-with(@href,'/build')]");
        const buildingProductsCount = await buildingProducts.count();
        console.log('No of products having "/build" in their title is : ' + buildingProductsCount)
        expect(buildingProductsCount).toBeGreaterThan(0);
        // single text content
        console.log('First product title is : ' + await buildingProducts.first().textContent());
        console.log('last product title is : ' + await buildingProducts.last().textContent());
        console.log('nth(2) product title is : ' + await buildingProducts.nth(2).textContent());
        
        // multiple text contents
        console.log('All products titles are : ' + await buildingProducts.allTextContents());
    });

    test('4. XPath with test() function', async({page}) => {
        const registerLink = page .locator('//a[text()="Register"]');
        await expect(registerLink).toBeVisible();
    })

    test('5. Xpath with last() function', async({page}) =>{
        // const googlePlus = page.locator("//div[@class='column follow-us']//a[text()='Google+']");
        const lastlink = page.locator("//div[@class='column follow-us']//li").last();
        await expect(lastlink).toBeVisible();
        const lastlinkText = await lastlink.textContent();
        console.log('Last link in the follow us section is : ', lastlinkText);
        
    })
    test('6. Xpath with first() function', async({page}) =>{
        const firstlink = page.locator("//div[@class='column follow-us']//li").first();
        await expect(firstlink).toBeVisible();
        const firstlinkText = await firstlink.textContent();
        console.log('First link in the follow us section is : ', firstlinkText);
    })
    test('7. Xpath with nth() function', async({page}) =>{
        const nthlink = page.locator("//div[@class='column follow-us']//li").nth(2);
        await expect(nthlink).toBeVisible();
        const nthlinkText = await nthlink.textContent();
        console.log('Nth link in the follow us section is : ', nthlinkText);
        
    })
});