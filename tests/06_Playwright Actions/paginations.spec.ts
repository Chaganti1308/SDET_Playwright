import {test, expect} from '@playwright/test';

const baseURL = 'https://sdetqa.vercel.app/autoplay';
test.describe('Paginations Check', () => {
    test.beforeEach(async({page}) => {
        await page.goto(baseURL);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });

    test('Home Pagination Check', async ({page}) => {
        const homeLink = page.getByText('Home', { exact: true });
        await expect(homeLink).toBeVisible();
        await homeLink.click();
        
    });

    test('Forms Pagination Check', async ({page}) => {
        const formsLink = page.getByText('Forms', { exact: true })
        await expect(formsLink).toBeVisible();
        await formsLink.click();

    });

    test('Tables Pagination Check', async ({page}) => {
        const tablesLink = page.getByText('Tables', { exact: true });
        await expect(tablesLink).toBeVisible();
        await tablesLink.click();

    });

    test('Popups Pagination Check', async ({page}) => {
        const popupsLink = page.getByRole('link', { name: 'Popups' })
        await expect(popupsLink).toBeVisible();
        await popupsLink.click();

    });

    test('Files Pagination Check', async ({page}) => {
        const filesLink = page.getByText('Files', { exact: true });
        await expect(filesLink).toBeVisible();
        await filesLink.click();

    });

    test('Advanced Pagination Check', async ({page}) => {
        const advancedLinks = page.getByText('Advanced', { exact: true });
        await expect(advancedLinks).toBeVisible();
        await advancedLinks.click();

    });
    

});