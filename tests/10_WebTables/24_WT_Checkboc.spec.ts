import {test, expect} from "@playwright/test";

test("Select a user from the second page and print user info ", async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

    await page.locator("tr:has(td:text('Rohan.Mehta'))").locator('input').first().click();

})