const { test, expect } = require('@playwright/test');
const { disableAnimations } = require('./utils/stabilize');

test('payment flow success', async ({ page }) => {
  // Set auth in localStorage
  await page.addInitScript(({ user, token }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }, { user: { id: 'u1', email: 'u@e.com' }, token: 't' });

  // Prevent auto-redirect after success (extend 2s timeout)
  await page.addInitScript(() => {
    const _setTimeout = window.setTimeout;
    window.setTimeout = (fn, t, ...args) => _setTimeout(fn, t === 2000 ? 60000 : t, ...args);
  });

  // Mock the payment POST response deterministically
  await page.route('**/api/payments', async route => {
    const json = {
      id: 'pay-vis-1',
      user_id: 'u1',
      amount: 123.45,
      currency: 'USD',
      payment_method: 'credit_card',
      status: 'completed',
      description: 'Visual test',
      created_at: '2024-01-01T00:00:00Z',
    };
    await route.fulfill({ json, status: 201 });
  });

  await page.goto('http://localhost:3000/payment');
  await disableAnimations(page);

  // Fill the form
  await page.fill('input[name="amount"]', '123.45');
  await page.selectOption('select[name="currency"]', 'USD');
  await page.selectOption('select[name="paymentMethod"]', 'credit_card');
  await page.fill('textarea[name="description"]', 'Visual test');

  // Submit
  await page.click('button[type="submit"]');

  // Wait for success message to appear
  await expect(page.getByText('Payment completed!', { exact: false })).toBeVisible();

  // Snapshot success state
  await expect(page).toHaveScreenshot('payment-success.png', { fullPage: true });
});


