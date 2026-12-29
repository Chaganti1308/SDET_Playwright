import { test, expect } from '@playwright/test';

const baseURL = 'https://www.bstackdemo.com/';

test.describe('Verify Product Sorting and Information Retrieval', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(baseURL);

        await expect(page).toHaveTitle('StackDemo');
        await expect(page.getByText('BrowserStack')).toBeVisible();
    })

    test('1. Navigate to the Webpage', async ({ page }) => {
        await page.goto(baseURL);

        // url check
        await expect(page).toHaveURL('https://www.bstackdemo.com/');
        console.log('Web page Loaded Successfully');

    })

    test('2. Interact with the "Order by" Dropdown', async ({ page }) => {
        // locate orderby dropdown
        const orderByDropdown = page.getByRole('combobox');

        // assertion for visibility and enable
        await expect(orderByDropdown).toBeVisible();
        await expect(orderByDropdown).toBeEnabled();

        // selecting the option from dropdown - lowest to highest
        const lowestToHighestOption = orderByDropdown.selectOption({ label: 'Lowest to highest' });
        await expect(orderByDropdown).toHaveValue('lowestprice');
    })

    test('3. Retrieve and Print Product Information', async ({ page }) => {

        // locating the productName element and get all the titles
        const productNames = await page.locator('.shelf-item__title').allTextContents();
        // count of productNames array
        const productNamesCount = productNames.length;
        console.log("All Product Titles : ", productNames);
        console.log('Product Names Count : ', productNamesCount);

        // locating the productprices element and get all the prices
        const productPrices = await page.locator('.shelf-item__price').allTextContents();
        console.log("All Product Prices : ", productPrices);
        // count of productprices array
        const productPriceCount = productPrices.length;
        console.log('Product Prices Count : ', productPriceCount);

        expect(productNamesCount).toBe(productPriceCount);

        for (let i = 0; i < productNames.length; i++) {

            console.log(productNames[i], '---', productPrices[i]);

        }

    })

    test('4. Identify and Print the Lowest Priced Product', async ({ page }) => {
        // Step 1: Locate and validate the sorting dropdown
        const orderByDropdown = page.getByRole('combobox');

        await expect(orderByDropdown).toBeVisible();
        await expect(orderByDropdown).toBeEnabled();

        // Step 2: Select Lowest to highest option
        await orderByDropdown.selectOption({ label: 'Lowest to highest' });

        // Verify sorting option is selected
        await expect(orderByDropdown).toHaveValue('lowestprice');


        // Wait for sorting
        await page.waitForTimeout(1000);

        // Step 3: Retrieve all product names after sorting
        const productNames = await page.locator('.shelf-item__title').allTextContents();

        console.log('All Product Titles:', productNames);

        // Step 4: Retrieve all product prices after sorting
        const productPrices = await page.locator('.shelf-item__price').allTextContents();

        console.log('All Product Prices:', productPrices);

        // Step 5: Get the last product name
        const firstProductName = productNames[0];
        // Step 6: Get the last product price
        const firstProductPrice = productPrices[0];

        // Step 7: Print highest-priced product information
        console.log('Lowest Priced Product :', firstProductName, '---', firstProductPrice);

    })


    test('5. Identify and Print the Highest Priced Product', async ({ page }) => {

        // Step 1: Locate and validate the sorting dropdown
        const orderByDropdown = page.getByRole('combobox');

        await expect(orderByDropdown).toBeVisible();
        await expect(orderByDropdown).toBeEnabled();

        // Step 2: Select Lowest to highest option
        await orderByDropdown.selectOption({ label: 'Lowest to highest' });

        // Verify sorting option is selected
        await expect(orderByDropdown).toHaveValue('lowestprice');


        // Wait for sorting
        await page.waitForTimeout(1000);

        // Step 3: Retrieve all product names after sorting
        const productNames = await page.locator('.shelf-item__title').allTextContents();

        console.log('All Product Titles:', productNames);

        // Step 4: Retrieve all product prices after sorting
        const productPrices = await page.locator('.shelf-item__price').allTextContents();

        console.log('All Product Prices:', productPrices);

        // Step 5: Get the last product name
        const lastProductName = productNames[productNames.length - 1];

        // Step 6: Get the last product price
        const lastProductPrice = productPrices[productPrices.length - 1];

        // Step 7: Print highest-priced product information
        console.log('Highest Priced Product:', lastProductName, '---', lastProductPrice);

    });

})