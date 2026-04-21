import { test, expect } from '@playwright/test';

test('End-to-End: Login and Navigate to Schools', async ({ page }) => {
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('BROWSER ERROR:', msg.text());
  });

  // 1. Go to Login Page
  await page.goto('/login');
  await expect(page).toHaveTitle(/MSMP/);

  // 2. Perform Login
  await page.fill('input[type="email"]', 'superadmin@msmp.com');
  await page.fill('input[type="password"]', 'superadmin123');
  await page.click('button[type="submit"]');

  // 3. Wait for Dashboard redirection
  await expect(page).toHaveURL(/\/dashboard/);
  
  // 4. Verify Dashboard content (handle either Welcome message or descriptive error)
  const welcomeHeader = page.locator('h1');
  const errorAlert = page.locator('div[style*="color: red"]');

  // Wait for either the welcome message to appear or an error alert to be visible
  await Promise.race([
    expect(welcomeHeader).toContainText(/Welcome/, { timeout: 15000 }),
    expect(errorAlert).toBeVisible({ timeout: 15000 }).then(async () => {
        const errorText = await errorAlert.innerText();
        throw new Error(`Dashboard failed to load: ${errorText}`);
    })
  ]);

  // 5. Navigate to Schools via Navbar
  await page.click('nav >> text=Schools');
  await expect(page).toHaveURL(/\/schools/);

  // 6. Verify Schools page content
  await expect(page.locator('h1')).toHaveText('Schools Management');
  await expect(page.locator('table')).toBeVisible();

  // 7. Navigate to Add New School
  await page.click('text=Add New School');
  await expect(page).toHaveURL(/\/schools\/new/);
  await expect(page.locator('h1')).toHaveText('Register New School');
});
