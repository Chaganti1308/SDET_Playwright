/*
PW LOCATORS FILTERS

1. Verify 'Add to Cart' for Product2 is visible
2. Count Items not having 'Out Of Stock'
3. Find Items with having 'In Stock'
4. Verify elements using data-test-id
5. Count all elements with test-ids
6. Find 'Say goodBye' button for John
7. Find 'Say Hello' button for Mary
8. Find 'Subscribe' buttons using Multiple Conditions
9. Find 'Details' buttons for done tasks
10. Verify stock status counts 


 */

import {test,expect} from '@playwright/test';

// Hooks 
// beforeEach() -- runs before every Test
test.beforeEach(async({page}) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice');
});

// afterAll() -- runs after all tests
test.afterEach(async({page}) =>{
    await page.close();
})



test('1. Verify "Add to Cart" for Product2', async({page}) => {

    const addToCartProduct2 = page.getByRole('listitem')
              .filter({hasText:'Product 2'})
              .getByRole('button',{name : 'Add to Cart'});
    
    await expect(addToCartProduct2).toBeVisible();

    await addToCartProduct2.click();

    await page.close();

});

test('2. Count Items not having "Out Of Stock"', async({page})=>{
    
    const inStockItems =  page.locator('.card').nth(1)// second card
                         .getByRole('listitem')
                         //.locator('span')
                         .filter({hasNotText:'Out of stock'});

    const count = await inStockItems.count();
    console.log('Not Out of Stock Count:',count);

    // Verify count
    await expect(inStockItems).toHaveCount(3);
    
});

test('3. Find Items with having "In Stock"', async({page})=>{
    
    const inStockItems =  page
                         .getByRole('listitem')
                         .filter({hasText:'In stock'});

    const count = await inStockItems.count();
    console.log('In Stock Count:',count);

    // Verify count
    await expect(inStockItems).toHaveCount(3);
    
});

test('4. Verify elements using data-test-id', async({page})=>{
    
    // locating elements using test id
    const apple =  page.getByTestId('apple');
    const banana =  page.getByTestId('banana');
    const orange =  page.getByTestId('orange');
    const kiwi =  page.getByTestId('kiwi');
    const mango =  page.getByTestId('mango');

    // visibility
    await expect(apple).toBeVisible();
    await expect(banana).toBeVisible();
    await expect(orange).toBeVisible();
    await expect(kiwi).toBeVisible();
    await expect(mango).toBeVisible();

    // verify text content()
    await expect(apple).toContainText("apple");
    await expect(banana).toContainText('banana');
    await expect(orange).toContainText("orange");
    await expect(kiwi).toContainText('kiwi');
    await expect(mango).toContainText('mango');
});


test('5. Count all elements with test-ids', async({page}) => {

    // GET ALL ELEMENTS
    const testids = page.locator('[data-testid]');

    const firstEle =  testids.first();
    const lastEle =  testids.last();
    const nthEle  =  testids.nth(2);

    console.log('Fruits : ', await firstEle.innerText(),await lastEle.innerText(),await nthEle.innerText());
    
});


test('6. Find "Say goodBye" button for John', async({page}) => {

    const goodbyeBtn = page.getByRole('listitem')
                          .filter({hasText : 'John'})
                          .getByRole('button',{name:'Say goodbye'});

    await expect(goodbyeBtn).toBeVisible();

    await expect(goodbyeBtn).toContainText('Say goodbye');
});  


test('7. Find "Say Hello" button for Mary', async({page}) => {

    const goodbyeBtn = page.getByRole('listitem')
                          .filter({hasText : 'Mary'})
                          .getByRole('button',{name:'Say goodbye'});

    await expect(goodbyeBtn).toBeVisible();

    await expect(goodbyeBtn).toContainText('Say goodbye');
});  


test('8.Find "Subscribe" buttons using multiple conditions', async ({ page }) => {
    //Find buttons that are both role="button" and have title "Subscribe"

    const subscribeButtons = page
        .getByRole('button')   // condition1
        .and(page.getByTitle('Subscribe', {exact:true}));     // condition 2

    console.log("Subscribe buttons count:", await subscribeButtons.count());

    await expect(subscribeButtons).toHaveCount(2);
    await expect(subscribeButtons.first()).toBeVisible();
    await expect(subscribeButtons.last()).toBeVisible();
}); 

test('9. Find "Details" buttons for done tasks', async({page}) => {

    const detailsBtn = page.getByRole('listitem')
                          .filter({hasText : 'Done'})
                          .getByRole('button',{name:'details'});


    await expect(detailsBtn).toHaveCount(2);
    await expect(detailsBtn.first()).toBeVisible();
    await expect(detailsBtn.last()).toBeVisible();
});


test('10. Verify stock status counts', async({page}) => {

    const inStock = page.getByRole('listitem')
                          .filter({hasText : 'In stock'});

    const outOfStock = page.getByRole('listitem')
                          .filter({hasText : 'Out of stock'});

    

    await expect(inStock).toHaveCount(3);
    await expect(outOfStock).toHaveCount(2);
});