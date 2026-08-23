import { test, expect } from '../fixtures/auth';

test.describe('Employer & Admin Navigation', () => {
  test('Employer page loads correctly for admin', async ({ authenticatedAdmin, page }) => {
    await page.goto('/employer');
    await expect(page).toHaveURL('/employer');
  });
});
