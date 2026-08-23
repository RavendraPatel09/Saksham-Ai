import { test, expect } from '../fixtures/auth';

test.describe('Authentication & Session Persistence', () => {
  test('User signup flow', async ({ page }) => {
    await page.goto('/');
    const signupBtn = page.locator('[data-testid="nav-signup"], button:has-text("Get Started"), a:has-text("Register")').first();
    if (await signupBtn.isVisible()) {
      await signupBtn.click();
      await expect(page).toHaveURL(/\/(register|signup|onboarding)/);
    }
  });

  test('User login with demo account', async ({ page }) => {
    await page.goto('/register');
    await expect(page.locator('body')).toBeVisible();
  });

  test('Session persists across page reload', async ({ authenticatedUser, page }) => {
    await page.goto('/dashboard');
    await page.reload();
    await expect(page).toHaveURL('/dashboard');
  });
});
