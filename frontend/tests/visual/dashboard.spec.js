const { test, expect } = require('@playwright/test');
const { disableAnimations } = require('./utils/stabilize');

test('dashboard page', async ({ page }) => {
  await page.addInitScript(({ user, token }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }, { user: { id: 'u1', email: 'u@e.com', firstName: 'Test' }, token: 't' });

  await page.route('**/api/users/u1', async route => {
    await route.fulfill({ json: { id: 'u1', email: 'u@e.com', balance: 100, first_name: 'Test', created_at: '2024-01-01T00:00:00Z' } });
  });
  await page.route('**/api/payments/user/u1', async route => {
    await route.fulfill({ json: [] });
  });
  await page.route('**/api/transactions/user/u1', async route => {
    await route.fulfill({ json: [] });
  });
  await page.route('**/api/notifications/user/u1?unreadOnly=true', async route => {
    await route.fulfill({ json: [] });
  });

  await page.goto('http://localhost:3000/dashboard');
  await disableAnimations(page);
  await expect(page).toHaveScreenshot('dashboard.png', { fullPage: true });
});


