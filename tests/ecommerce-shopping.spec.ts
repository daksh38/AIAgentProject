import { test } from '@playwright/test';

test('should login and add iPhone X to cart', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', {
    waitUntil: 'domcontentloaded',
  });

  // Fill in the login credentials
  await page.locator('input[name="username"]').fill('rahulshettyacademy');
  await page.locator('input[name="password"]').fill('Learning@830$3mK2');

  // Handle dialog alerts
  page.on('dialog', async dialog => {
    await dialog.accept();
  });

  // Click the Sign In button
  await page.locator('input[type="submit"]').click();
  await page.waitForNavigation();

  // Wait for products to load
  await page.waitForLoadState('networkidle');

  // Find and click Add button for iPhone X
  const appCards = page.locator('app-card');
  for (let i = 0; i < await appCards.count(); i++) {
    const card = appCards.nth(i);
    const cardText = await card.textContent();

    if (cardText?.toLowerCase().includes('iphone x')) {
      await card.scrollIntoViewIfNeeded();
      await card.locator('button').last().click();
      break;
    }
  }

  await page.waitForTimeout(1000);
});
