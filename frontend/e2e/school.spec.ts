import { test, expect } from '@playwright/test';

test.describe('School Management Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'superadmin@msmp.com');
    await page.fill('input[type="password"]', 'superadmin123');
    await page.click('button[type="submit"]');
    // Ensure we are fully logged in and on the dashboard before continuing
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 10000 });
  });

  test('should create and display a new school', async ({ page }) => {
    const schoolName = `Test School ${Date.now()}`;
    const schoolCode = `TS${Math.floor(Math.random() * 1000)}`;

    await page.click('nav >> text=Schools');
    await expect(page).toHaveURL(/\/schools/);
    
    // Check for 403 error message before proceeding
    const errorAlert = page.locator('div[style*="color: red"]');
    if (await errorAlert.isVisible()) {
        const errorText = await errorAlert.innerText();
        throw new Error(`Failed to load schools page: ${errorText}`);
    }

    await page.click('text=Add New School');
    await expect(page).toHaveURL(/\/schools\/new/);

    await page.fill('label:has-text("School Name") + br + input', schoolName);
    await page.fill('label:has-text("School Code") + br + input', schoolCode);
    await page.fill('input[type="email"]', 'contact@testschool.com');
    await page.fill('textarea', '123 Test St, Education City');

    await page.click('button:has-text("Create School")');

    await expect(page).toHaveURL(/\/schools/);
    
    // Explicitly wait for the table to contain the new school
    const table = page.locator('table');
    await expect(table).toContainText(schoolName, { timeout: 10000 });
    await expect(table).toContainText(schoolCode);
  });
});
