
import { test, expect } from '@playwright/test';

const baseURL = 'https://sdetqa.vercel.app/autoplay';

test.describe('Country Dropdown Validation', () => {

  // TC 1: Launch the URL
  test.beforeEach(async ({ page }) => {
    await page.goto(baseURL);

    // MODIFIED: Verify that the page loads successfully
    await expect(page.getByText('AutoPlay')).toBeVisible();
  });

  test('Verify country dropdown functionality', async ({ page }) => {

    const countryDropdown = page.locator('#country');

    // TC 2: Locate Country dropdown
    await expect(countryDropdown).toBeVisible();

    // TC 3: Get default selected value
    // MODIFIED: Verify the actual default value
    await expect(countryDropdown).toHaveValue('india');

    // TC 4: Select option using label "USA"
    await countryDropdown.selectOption({ label: 'USA' });
    await expect(countryDropdown).toHaveValue('usa');

    // TC 5: Select option using value "uk"
    await countryDropdown.selectOption({ value: 'uk' });
    await expect(countryDropdown).toHaveValue('uk');

    // TC 6: Select option using index (3)
    await countryDropdown.selectOption({ index: 3 });
    await expect(countryDropdown).toHaveValue('germany');

    // TC 7: Select option using value + label (France)
    await countryDropdown.selectOption({
      label: 'France',
      value: 'france'
    });
    await expect(countryDropdown).toHaveValue('france');

    // TC 8: Count total dropdown options
    const options = countryDropdown.locator('option');

    // MODIFIED: Assertion verifies the expected count
    await expect(options).toHaveCount(5);

    // TC 9: Get all option texts
    const dropdownTexts = await options.allTextContents();

    // MODIFIED: Assert that Germany exists in the list
    expect(
      dropdownTexts.map(text => text.trim())
    ).toContain('Germany');

    // TC 10: Print dropdown options
    // Retained: Console output for all options
    console.log('Dropdown options:', dropdownTexts);

  });
});
