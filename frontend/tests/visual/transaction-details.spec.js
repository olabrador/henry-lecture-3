const { test, expect } = require('@playwright/test');
const { disableAnimations } = require('./utils/stabilize');

test('transaction details page', async ({ page }) => {
  await page.addInitScript(({ user, token }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }, { user: { id: 'u1', email: 'u@e.com' }, token: 't' });

  await page.route('**/api/transactions/t1', async route => {
    const json = { id: 't1', user_id: 'u1', amount: 10, currency: 'USD', type: 'payment', status: 'completed', created_at: '2024-01-01T00:00:00Z' };
    await route.fulfill({ json });
  });

  await page.goto('http://localhost:3000/transactions/t1');
  await disableAnimations(page);
  await expect(page).toHaveScreenshot('transaction-details.png', { fullPage: true });
});


