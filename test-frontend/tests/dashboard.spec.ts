import { test, expect } from '@playwright/test';

test.describe('Dashboard Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display dashboard title and metrics', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/Dashboard/);
    
    // Check main heading
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    
    // Check metrics cards are present
    await expect(page.getByText('Total Agents')).toBeVisible();
    await expect(page.getByText('Active Conversations')).toBeVisible();
    await expect(page.getByText('Success Rate')).toBeVisible();
    await expect(page.getByText('Avg Response Time')).toBeVisible();
  });

  test('should display metrics with correct values', async ({ page }) => {
    // Check that metrics display actual values
    await expect(page.getByText('5')).toBeVisible(); // Total Agents
    await expect(page.getByText('2')).toBeVisible(); // Active Conversations
    await expect(page.getByText('94.2%')).toBeVisible(); // Success Rate
    await expect(page.getByText('1.2s')).toBeVisible(); // Avg Response Time
  });

  test('should display alerts section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Recent Alerts' })).toBeVisible();
    
    // Check for alert items
    await expect(page.getByText('Agent "Sales Bot" offline')).toBeVisible();
    await expect(page.getByText('High response time detected')).toBeVisible();
  });

  test('should display recent conversations', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Recent Conversations' })).toBeVisible();
    
    // Check conversation table headers
    await expect(page.getByText('Phone Number')).toBeVisible();
    await expect(page.getByText('Agent')).toBeVisible();
    await expect(page.getByText('Duration')).toBeVisible();
    await expect(page.getByText('Status')).toBeVisible();
    
    // Check for conversation data
    await expect(page.getByText('+1 (555) 123-4567')).toBeVisible();
  });

  test('should have functional sidebar navigation', async ({ page }) => {
    // Check sidebar is visible
    await expect(page.getByRole('navigation')).toBeVisible();
    
    // Check navigation links
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Agents' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Conversations' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Templates' })).toBeVisible();
    
    // Test navigation to agents page
    await page.getByRole('link', { name: 'Agents' }).click();
    await expect(page).toHaveURL('/agents');
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that content is still visible and properly arranged
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByText('Total Agents')).toBeVisible();
    
    // Check that navigation is accessible (might be collapsed on mobile)
    await expect(page.getByRole('navigation')).toBeVisible();
  });
});