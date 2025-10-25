const { test, expect } = require('@playwright/test');
const { disableAnimations } = require('./utils/stabilize');

test('login page', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await disableAnimations(page);
  await expect(page).toHaveScreenshot('login.png', { fullPage: true });
});


