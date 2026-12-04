import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('tta_secret');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="primary-header"]').getByText('TTACart').click();
  await expect(page.locator('[data-test="primary-header"] span')).toContainText('TTACart');
  await page.locator('[data-test="item-test-allthethings-tshirt-red-title-link"]').click();
  await page.locator('[data-test="add-to-cart"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Rajesh');
  await page.locator('[data-test="firstName"]').press('Tab');
  await page.locator('[data-test="lastName"]').fill('Thomas');
  await page.locator('[data-test="lastName"]').press('Tab');
  await page.locator('[data-test="postalCode"]').fill('01721');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="title-row"]')).toContainText('Checkout: Overview');
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');
  await page.locator('[data-test="back-to-products"]').click();
  await page.locator('[data-test="open-menu"]').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
});