/*
3. Test Cases – Sorted Dropdown Validation 
S.No Steps Expected Result 
17 Locate sorted dropdown options Options should be visible 
18 Get all dropdown option texts Should return list of values 
19 Store original list Original order should be preserved 
20 Create sorted copy of list New sorted list should be created 
21 Compare original vs sorted list Both should be equal (sorted) 
*/



import { test, expect } from '@playwright/test';

const baseURL = 'https://sdetqa.vercel.app/autoplay';

test.describe('Sorted Dropdown Validation', () => {

    // Launch the URL before each test
    test.beforeEach(async ({ page }) => {
        await page.goto(baseURL);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });

    // TC 17: Locate sorted dropdown options
    test('Locate sorted dropdown options', async ({ page }) => {

        const fruitsDropdown = page.locator('#sorted');
        // const fruitsDropdown = page.locator('#colors');

        // Verify dropdown visibility
        await expect(fruitsDropdown).toBeVisible();

    });

    // TC 18: Get all dropdown option texts
    test('Get all dropdown option texts', async ({ page }) => {

        const fruitsDropdown = page.locator('#sorted');
        // const fruitsDropdown = page.locator('#colors');


        // Fetch all dropdown option texts
        const fruitOptions = await fruitsDropdown.locator('option').allTextContents();

        console.log('All Fruit Options:', fruitOptions);

        // Verify that options are available
        expect(fruitOptions.length).toBeGreaterThan(0);

    });

    // TC 19: Store original list
    test('Store original list', async ({ page }) => {

        const fruitsDropdown = page.locator('#sorted');

        // Fetch dropdown option texts
        const fruitOptions = await fruitsDropdown.locator('option').allTextContents();

        // Store original array
        const originalList = fruitOptions;

        console.log('Original Fruit List:', originalList);

        expect(originalList.length).toBeGreaterThan(0);

    });

    // TC 20: Create sorted copy of list
    test('Create sorted copy of list', async ({ page }) => {

        const fruitsDropdown = page.locator('#sorted');

        // Fetch dropdown option texts
        const fruitOptions = await fruitsDropdown.locator('option').allTextContents();

        // 1. Original array
        const originalList = fruitOptions;

        // 2. Copy of original array
        const copiedList = [...originalList];

        // 3. Sorted copy of original array
        const sortedFruitList = [...originalList].sort();

        console.log('Original Fruit List:', originalList);
        console.log('Copied Fruit List:', copiedList);
        console.log('Sorted Fruit List:', sortedFruitList);

        // Verify copied list matches original list
        expect(copiedList).toEqual(originalList);

    });

    // TC 21: Compare original vs sorted list
    test('Compare original vs sorted list', async ({ page }) => {

        const fruitsDropdown = page.locator('#sorted');

        // Fetch dropdown option texts
        const fruitOptions = await fruitsDropdown.locator('option').allTextContents();

        // 1. Original array
        const originalList = fruitOptions;

        // 2. Copy of original array
        const copiedList = [...originalList];

        // 3. Sorted array
        const sortedFruitList = [...originalList].sort();

        console.log('Original Fruit List:', originalList);
        console.log('Copied Fruit List:', copiedList);
        console.log('Sorted Fruit List:', sortedFruitList);

        // Verify original list is already sorted
        expect(originalList).toEqual(sortedFruitList);

    });

});
