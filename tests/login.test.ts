import { test, expect } from '@playwright/test';

test('should allow user to login', async ({ page }) => {
  // Navigate to login page
  await page.goto('file:///C:/Miniproject_Typescript/html/login.html');
  
  // Fill login form
  await page.fill('input[name="username"]', 'testuser');
  await page.fill('input[name="password"]', 'password123');
  
  // Click login button
  await page.click('button[type="submit"]');
  
  // Wait for navigation and verify login
  await page.waitForNavigation();
  const userProfile = await page.locator('text=Welcome, testuser');
  
  // Assert user is logged in
  await expect(userProfile).toBeVisible();
});
