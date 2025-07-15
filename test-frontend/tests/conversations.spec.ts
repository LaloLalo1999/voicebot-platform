import { test, expect } from '@playwright/test';

test.describe('Conversations Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/conversations');
  });

  test('should display conversations page with metrics', async ({ page }) => {
    // Check page title and heading
    await expect(page).toHaveTitle(/Conversations/);
    await expect(page.getByRole('heading', { name: 'Conversations' })).toBeVisible();
    
    // Check metrics cards
    await expect(page.getByText('Total Conversations')).toBeVisible();
    await expect(page.getByText('Active Now')).toBeVisible();
    await expect(page.getByText('Avg Duration')).toBeVisible();
    await expect(page.getByText('Success Rate')).toBeVisible();
  });

  test('should display conversation metrics with values', async ({ page }) => {
    // Check metric values
    await expect(page.getByText('156')).toBeVisible(); // Total Conversations
    await expect(page.getByText('3')).toBeVisible(); // Active Now
    await expect(page.getByText('4:32')).toBeVisible(); // Avg Duration
    await expect(page.getByText('92.8%')).toBeVisible(); // Success Rate
  });

  test('should display conversations table', async ({ page }) => {
    // Check table headers
    await expect(page.getByText('Phone Number')).toBeVisible();
    await expect(page.getByText('Agent')).toBeVisible();
    await expect(page.getByText('Started At')).toBeVisible();
    await expect(page.getByText('Duration')).toBeVisible();
    await expect(page.getByText('Status')).toBeVisible();
    
    // Check for conversation data
    await expect(page.getByText('+1 (555) 123-4567')).toBeVisible();
    await expect(page.getByText('Customer Support Bot')).toBeVisible();
    await expect(page.getByText('5:23')).toBeVisible(); // Duration format
  });

  test('should format phone numbers correctly', async ({ page }) => {
    // Check that phone numbers are properly formatted
    await expect(page.getByText('+1 (555) 123-4567')).toBeVisible();
    await expect(page.getByText('+1 (555) 987-6543')).toBeVisible();
    await expect(page.getByText('+1 (555) 456-7890')).toBeVisible();
  });

  test('should display status badges', async ({ page }) => {
    // Check for status badges with proper styling
    const statusBadges = page.locator('[class*="bg-green-100"], [class*="bg-red-100"], [class*="bg-yellow-100"]');
    await expect(statusBadges.first()).toBeVisible();
  });

  test('should format duration properly', async ({ page }) => {
    // Check duration formatting (mm:ss format)
    await expect(page.getByText('5:23')).toBeVisible();
    await expect(page.getByText('3:45')).toBeVisible();
    await expect(page.getByText('7:12')).toBeVisible();
  });

  test('should navigate to other pages', async ({ page }) => {
    // Navigate to Agents page
    await page.getByRole('link', { name: 'Agents' }).click();
    await expect(page).toHaveURL('/agents');
    
    // Navigate back to Conversations
    await page.getByRole('link', { name: 'Conversations' }).click();
    await expect(page).toHaveURL('/conversations');
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that content is still visible
    await expect(page.getByRole('heading', { name: 'Conversations' })).toBeVisible();
    await expect(page.getByText('Total Conversations')).toBeVisible();
    
    // On mobile, table might stack or scroll horizontally
    await expect(page.getByText('Phone Number')).toBeVisible();
  });

  test('should handle table scrolling on small screens', async ({ page }) => {
    // Set narrow viewport to test horizontal scrolling
    await page.setViewportSize({ width: 320, height: 568 });
    
    // Check that table is still functional
    await expect(page.getByText('Phone Number')).toBeVisible();
    await expect(page.getByText('+1 (555) 123-4567')).toBeVisible();
  });
});