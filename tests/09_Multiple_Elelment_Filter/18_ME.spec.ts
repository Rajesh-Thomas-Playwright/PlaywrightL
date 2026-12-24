import { test, expect } from '@playwright/test';

test("Basic verify how to handle multiple elements", async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const rightPanelLinks: string[] = await page.locator('a.list-group-item').allInnerTexts();
    console.log(rightPanelLinks.length);

    for (const link of rightPanelLinks) {
        console.log(link);

    }

    for (const linktext of rightPanelLinks) {
        if (linktext === "Forgotten Password") {
            await page.getByText(linktext).first().click()

        }

    }

    const rightPanelLinks_all = await page.locator("a.list-group-item").all();

    for (const link of rightPanelLinks_all) {
        console.log(await link.getAttribute('href'));
        
    }

    await page.pause();
});