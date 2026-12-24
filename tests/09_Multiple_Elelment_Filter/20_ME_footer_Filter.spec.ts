import { test, expect, Locator } from '@playwright/test';

test("Basic verify how to handle multiple elements", async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const footerLinks = await page.locator('footer a');
    let deliveryLink = footerLinks.filter({ hasText: "Delivery Information"})
    console.log(await deliveryLink.innerText());

    await page.pause();
});