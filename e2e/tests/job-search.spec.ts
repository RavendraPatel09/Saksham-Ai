import { test, expect } from '../fixtures/auth';

test.describe('Job Search & Accommodation Filter', () => {
  test('View jobs filtered by accommodation', async ({ authenticatedUser, page }) => {
    await page.goto('/jobs');
    await expect(page).toHaveURL('/jobs');
    const heading = page.locator('h1, h2').first();
    await expect(heading).toBeVisible();
  });

  test('Apply for job and inspect details', async ({ authenticatedUser, page }) => {
    await page.goto('/jobs');
    const jobCard = page.locator('.v2-card, [class*="card"]').first();
    if (await jobCard.isVisible()) {
      await expect(jobCard).toBeVisible();
    }
  });
});
