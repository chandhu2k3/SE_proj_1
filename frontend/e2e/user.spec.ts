import { test, expect } from '@playwright/test';

test.describe('Persona Management Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'superadmin@msmp.com');
    await page.fill('input[type="password"]', 'superadmin123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 10000 });
  });

  test('should create a new school and then an admin user for it', async ({ page }) => {
    const schoolName = `User School ${Date.now()}`;
    const adminEmail = `admin_${Date.now()}@test.com`;

    // 1. Create a school first
    await page.click('nav >> text=Schools');
    await page.click('text=Add New School');
    await page.fill('label:has-text("School Name") + br + input', schoolName);
    await page.fill('label:has-text("School Code") + br + input', `C${Date.now()}`);
    await page.fill('input[type="email"]', 'school@test.com');
    await page.click('button:has-text("Create School")');
    await expect(page).toHaveURL(/\/schools/);

    // 2. Create an admin user for that school
    await page.click('nav >> text=Users');
    await expect(page).toHaveURL(/\/users/);
    await page.click('text=Add New User');
    
    await page.fill('[placeholder="First Name"]', 'School');
    await page.fill('[placeholder="Last Name"]', 'Admin');
    await page.fill('[placeholder="Email"]', adminEmail);
    await page.fill('[placeholder="Password"]', 'admin123');
    
    // Select the school we just created from the dropdown
    await page.selectOption('select >> nth=1', { label: schoolName });
    await page.click('button:has-text("Save User")');

    // 3. Verify user is in list
    const table = page.locator('table');
    await expect(table).toContainText(adminEmail, { timeout: 10000 });
  });
});
