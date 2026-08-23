import { test, expect } from '../fixtures/auth';

test.describe('AI Tools & Skills Assessment', () => {
  test('Skills assessment page opens and renders', async ({ authenticatedUser, page }) => {
    await page.goto('/assessment');
    await expect(page).toHaveURL('/assessment');
  });

  test('Communication assistant page loads', async ({ authenticatedUser, page }) => {
    await page.goto('/communication');
    await expect(page).toHaveURL('/communication');
  });
});
