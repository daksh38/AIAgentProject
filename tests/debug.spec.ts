import { test } from '@playwright/test';

test('inspect page structure', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', {
    waitUntil: 'domcontentloaded',
  });

  console.log('\n=== LOGIN PAGE STRUCTURE ===');
  console.log('Page title:', await page.title());

  // Get all visible text
  const bodyText = await page.locator('body').textContent();
  console.log('Body contains:', bodyText?.substring(0, 1000));

  // Log all form inputs
  const usernameInput = page.locator('input[name="username"]');
  console.log('Username input exists:', await usernameInput.count());

  // Fill and submit login
  await page.locator('input[name="username"]').fill('rahulshettyacademy');
  await page.locator('input[name="password"]').fill('learning');

  // Handle any dialogs
  page.on('dialog', async dialog => {
    console.log('Dialog appeared:', dialog.message());
    await dialog.accept();
  });

  // Click submit
  await page.locator('input[type="submit"]').click();

  // Wait and inspect products page
  await page.waitForTimeout(3000);

  console.log('\n=== AFTER LOGIN ===');
  console.log('Current URL:', page.url());

  // Check for various product containers
  console.log('app-card count:', await page.locator('app-card').count());
  console.log('div.card count:', await page.locator('div.card').count());
  console.log('.product count:', await page.locator('.product').count());
  console.log('app-product count:', await page.locator('app-product').count());

  // Get all text containing "iPhone"
  const iPhoneElements = page.locator(':text("iPhone")');
  console.log('Elements with "iPhone":', await iPhoneElements.count());

  // Print all elements with their text
  const allElements = await page.locator('*').all();
  const uniqueElements = new Set<string>();
  for (const el of allElements.slice(0, 50)) {
    const tag = await el.evaluate((e) => e.tagName);
    const className = await el.evaluate((e) => e.className);
    if (tag && className) {
      uniqueElements.add(`${tag}.${className}`);
    }
  }
  console.log('Element types (sample):', Array.from(uniqueElements).join(', '));

  // Try to find any element that contains "Add"
  const addElements = page.locator(':text("Add")');
  console.log('Elements with "Add":', await addElements.count());

  // Print page HTML structure
  const htmlStructure = await page.locator('body').innerHTML();
  console.log('HTML length:', htmlStructure.length);
  console.log('HTML preview:', htmlStructure.substring(0, 2000));
});

