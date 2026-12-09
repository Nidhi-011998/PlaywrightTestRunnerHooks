import { test, expect } from '@playwright/test';

// 1. Create a test suite
test.describe('Login Test Suite', () => {

    // 2. beforeAll - Executes once before all tests
    test.beforeAll(async () => {

        console.log('========== BEFORE ALL ==========');
        console.log('Login test suite started');

    });

    // 3. beforeEach - Executes before every test
    test.beforeEach(async ({ page }) => {

        console.log('---------- BEFORE EACH ----------');
        console.log('Opening SauceDemo login page');

        await page.goto('https://www.saucedemo.com/');

    });

    // 4. First test case
    test('Verify successful login with valid credentials', async ({ page }) => {

        console.log('Executing Test 1: Valid Login');

        await page.locator('#user-name').fill('standard_user');

        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.title')).toHaveText('Products');

        console.log('Test 1 completed successfully');

    });

    // 5. Second test case
    test('Verify error message with invalid credentials', async ({ page }) => {

        console.log('Executing Test 2: Invalid Login');

        await page.locator('#user-name').fill('invalid_user');

        await page.locator('#password').fill('wrong_password');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Username and password do not match');

        console.log('Test 2 completed successfully');

    });

    // 6. afterAll - Executes once after all tests
    test.afterAll(async () => {

        console.log('========== AFTER ALL ==========');
        console.log('Login test suite completed');

    });

});