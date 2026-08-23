import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  authenticatedUser: async ({ page }, use) => {
    const user = {
      email: 'demo.user@saksham.ai',
      password: 'DemoPass123!',
      userId: 'user-demo-1',
    };

    await page.goto('/dashboard');
    await use(user);
  },

  authenticatedAdmin: async ({ page }, use) => {
    const admin = {
      email: 'demo.admin@saksham.ai',
      password: 'AdminPass123!',
      adminId: 'admin-demo-1',
    };

    await page.goto('/employer');
    await use(admin);
  },
});

export { expect };
