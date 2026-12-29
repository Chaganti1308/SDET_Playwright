/**
 * 2. Test Cases – Multi Select Dropdown (Colors) 
S.No    Steps                     Expected Result 
11  Locate Colors dropdown -- Dropdown should be visible 
12  Get default selected value -- Default should be blue 
13  Select multiple options using labels (Red, Green, Yellow) --  All should be selected 
14  Select multiple options using values (red, green, yellow) -- All should be selected 
15  Select multiple options using index (0,2,3) --  Correct options should be selected 
16  Verify multiple selections -- Selected values should match input 

 */

import {test,expect} from '@playwright/test';

const baseURL = 'https://sdetqa.vercel.app/autoplay';

test.describe('Testcases -- Multi Select dropdown', () => {

    test.beforeEach(async ({page}) => {
        await page.goto(baseURL);

        await expect(page.getByText('AutoPlay')).toBeVisible();

    })
    test('Locating colors dropdown', async ({page}) => {
        const colorsDropdown = page.locator('#colors');
        await expect(colorsDropdown).toBeVisible();

    })

    test('Default Selected Value in the Dropdown', async({page}) => {
        const colorsDropdown = page.locator('#colors');

        const defaultColorSelected = await colorsDropdown.inputValue();
        console.log('Default selected value:', defaultColorSelected);

        await expect(colorsDropdown).toHaveValue('blue');
        
    })

    test('Select dropdown options using Labels', async({page}) => {
        const colorsDropdown = page.locator('#colors');

        await colorsDropdown.selectOption([
            {label : 'Red'},
            {label : 'Green'},
            {label : 'Yellow'}
        ]);
        // await expect(colorsDropdown).toHaveValue(['red','green','yellow']);
    })

    
    test('Select dropdown options using Values', async({page}) => {
        const colorsDropdown = page.locator('#colors');

        await colorsDropdown.selectOption([
            {value : 'red'},
            {value : 'green'},
            {value : 'yellow'}
        ]);
        // await expect(colorsDropdown).toHaveValue(['red','green','yellow']);
    })

    
    test('Select dropdown options using Indexes', async({page}) => {
        const colorsDropdown = page.locator('#colors');

        await colorsDropdown.selectOption([
            {index : 0},
            {index : 2},
            {index : 3}
        ]);
        // await expect(colorsDropdown).toHaveValue(['red','green','yellow']);
    });
})