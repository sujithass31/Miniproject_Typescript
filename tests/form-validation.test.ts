import { test, expect } from '@playwright/test';

test('should show error for invalid email input', async ({ page }) => {
  // Navigate to the signup page
  await page.goto('file:///C:/Miniproject_Typescript/html/login.html');

  // Fill the form with invalid email
  await page.fill('input[name="email"]', 'invalid-email');

  // Submit the form
  await page.click('button[type="submit"]');
  
  // Check for error message
  const errorMessage = page.locator('text=Please enter a valid email address');
  
  // Assert that the error message is visible
  await expect(errorMessage).toBeVisible();
});
