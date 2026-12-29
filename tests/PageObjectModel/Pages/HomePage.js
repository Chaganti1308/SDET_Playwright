/*
Responsibilities
Open product details
Add products to the shopping cart
Navigate to the Cart page
*/

import {test, expect} from '@playwright/test';

// export class HomePage{
//     constructor(page){
//         this.page = page;
//         this.productLinks = page.locator("div#tbodyid div.card-block h4.card-title a");
//         this.addToCartBtn = page.getByText('Add to cart', { exact: true });
//         this.cartLink = page.locator("#cartur");

//     }
// }

import { Page, Locator } from '@playwright/test';

export class HomePage {
//   private readonly page: Page;
//   private readonly productLinks: Locator;
//   private readonly addToCartButton: Locator;
//   private readonly cartLink: Locator;
//   private readonly categoryLinks: Locator;

  constructor(page) {
    this.page = page;
    this.productLinks = page.locator('div#tbodyid div.card h4.card-title a');
    this.addToCartButton = page.locator('a:has-text("Add to cart")');
    this.cartLink = page.locator('#cartur');
    this.categoryLinks = page.locator('.list-group a');
  }

  // Navigation methods
  async navigateToCart() {
    await this.cartLink.click();
  }

  // Product actions
  async addProductToCart(productName) {
    // Click on the product to view its details
    await this.selectProductByName(productName);
    
    // Handle the dialog that appears after adding to cart
    this.page.once('dialog', async dialog => {
      if (dialog.message().includes('added')) {
        await dialog.accept();
      }
    });

    // Click the "Add to cart" button
    await this.addToCartButton.click();
  }

 async selectProductByName(productName) {

  await this.waitForProductsToLoad();

  const product = this.productLinks.filter({
    hasText: productName
  });

  if (await product.count() > 0) {
    await product.first().click();
    return;
  }

  throw new Error(`Product "${productName}" not found on the page`);
}

  // Category filtering
  async selectCategory(categoryName) {
    const categories = await this.categoryLinks.all();
    
    for (const category of categories) {
      const name = await category.textContent();
      if (name?.trim().toLowerCase() === categoryName.toLowerCase()) {
        await category.click();
        await this.page.waitForLoadState('networkidle');
        return;
      }
    }
    
    throw new Error(`Category "${categoryName}" not found`);
  }

  // Verification methods
  async isProductVisible(productName) {
    const products = await this.productLinks.all();
    
    for (const product of products) {
      const name = await product.textContent();
      if (name?.trim() === productName) {
        return true;
      }
    }
    
    return false;
  }

  // Wait methods
  async waitForProductsToLoad() {
  await this.productLinks.first().waitFor({
    state: 'visible'
  });
}
}