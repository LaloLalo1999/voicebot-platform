import { test, expect } from '@playwright/test';

test.describe('Agents Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/agents');
  });

  test('should display agents page with search and filters', async ({ page }) => {
    // Check page title and heading
    await expect(page).toHaveTitle(/Agents/);
    await expect(page.getByRole('heading', { name: 'Agents' })).toBeVisible();
    
    // Check search input
    await expect(page.getByPlaceholder('Search agents...')).toBeVisible();
    
    // Check filter buttons
    await expect(page.getByRole('button', { name: 'All' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Active' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Inactive' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Draft' })).toBeVisible();
  });

  test('should display agent cards', async ({ page }) => {
    // Check for agent cards
    await expect(page.getByText('Customer Support Bot')).toBeVisible();
    await expect(page.getByText('Sales Assistant')).toBeVisible();
    await expect(page.getByText('Technical Support Agent')).toBeVisible();
    
    // Check agent details
    await expect(page.getByText('Handles customer inquiries and support requests')).toBeVisible();
    await expect(page.getByText('Assists with sales inquiries and product demos')).toBeVisible();
    
    // Check status badges
    await expect(page.locator('[class*="bg-green-100"]')).toBeVisible(); // Active status
  });

  test('should filter agents by status', async ({ page }) => {
    // Click on "Active" filter
    await page.getByRole('button', { name: 'Active' }).click();
    
    // Verify active agents are shown
    await expect(page.getByText('Customer Support Bot')).toBeVisible();
    
    // Click on "Inactive" filter
    await page.getByRole('button', { name: 'Inactive' }).click();
    
    // Wait for filter to apply
    await page.waitForTimeout(500);
  });

  test('should search agents', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search agents...');
    
    // Type in search box
    await searchInput.fill('Customer');
    
    // Wait for search results
    await page.waitForTimeout(500);
    
    // Check that filtered results are shown
    await expect(page.getByText('Customer Support Bot')).toBeVisible();
  });

  test('should have action buttons on agent cards', async ({ page }) => {
    // Look for action buttons (Edit, Delete, etc.)
    const agentCard = page.locator('[class*="border"]').first();
    
    // Check for Edit button
    await expect(agentCard.getByRole('button', { name: 'Edit' })).toBeVisible();
    
    // Check for Delete button  
    await expect(agentCard.getByRole('button', { name: 'Delete' })).toBeVisible();
  });

  test('should navigate back to dashboard', async ({ page }) => {
    // Click Dashboard link in sidebar
    await page.getByRole('link', { name: 'Dashboard' }).click();
    
    // Verify navigation
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that content is still visible
    await expect(page.getByRole('heading', { name: 'Agents' })).toBeVisible();
    await expect(page.getByPlaceholder('Search agents...')).toBeVisible();
    
    // Check that agent cards stack properly on mobile
    await expect(page.getByText('Customer Support Bot')).toBeVisible();
  });
});