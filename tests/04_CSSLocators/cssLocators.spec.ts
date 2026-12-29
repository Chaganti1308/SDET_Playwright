import { test, expect } from '@playwright/test';

const URL = 'https://demowebshop.tricentis.com/';

test.beforeEach(async ({ page }) => {
    await page.goto(URL);
});

test.describe('Working with CSS Locators', () => {

    test('CSS Locator with ID', async ({ page }) => {

        const searchInput = page.locator('#small-searchterms');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    test('CSS Locator with Class', async ({ page }) => {

        const searchInput = page.locator('.search-box-text');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    test('CSS Locator with Attribute', async ({ page }) => {

        const searchInput = page.locator('[value="Search store"]');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    test('CSS Locator with Class Name and Attribute', async ({ page }) => {

        const searchInput = page.locator('.search-box-text[name="q"]');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    test('CSS with Partial locators *',async({page}) => {
        const searchInput = page.locator('[id*="small-searchterms"]');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    test('CSS with Start locators ^',async({page}) => {
        const searchInput = page.locator('[id^="small"]');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        
        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    test('CSS with Start locators $',async({page}) => {
        const searchInput = page.locator('[id$="terms"]');
        const searchButton = page.locator('[value="Search"]');

        await searchInput.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    // Parent Child (direct child)
    test('CSS with Parent and Child (>)',async({page}) => {
        const searchInputBox = page.locator('form > input').first();
        const searchButton = page.locator('[value="Search"]');

        await searchInputBox.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

    // Parent Child (direct child)
    test('CSS with Parent and Child Desscendent Child(Space)',async({page}) => {
        const searchInputBox = page.locator('form input').first();
        const searchButton = page.locator('[value="Search"]');

        await searchInputBox.fill('14.1-inch Laptop');
        await searchButton.click();

        const productLink = page.getByRole('link', {
            name: '14.1-inch Laptop',
            exact: true
        });

        await expect(productLink).toHaveText('14.1-inch Laptop');
    });

});
