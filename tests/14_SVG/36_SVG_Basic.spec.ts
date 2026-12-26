import { test, expect, Locator } from '@playwright/test';

const URL = "https://www.flipkart.com/search";

test("Verify SVG Elements", async ({ page }) => {

    await page.goto(URL);
    await page.locator('//input[@name="q"]').fill("Mac Mini");

    const svgElements: Locator = page.locator('svg');

    await svgElements.first().click();

    await page.waitForTimeout(5000);

    const titleResults: Locator = page.locator("//div[contains(@data-id,'MPC') or contains(@data-id,'CPU')]");

    for (let i = 0; i < await titleResults.count(); i++) {
        const title: string | null = await titleResults.nth(i).textContent();
        console.log(title);
        
    }

})