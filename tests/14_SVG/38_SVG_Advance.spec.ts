import { test, expect, Locator } from '@playwright/test';

const URL = "https://app.thetestingacademy.com/playwright/widgets/svg";

test("Verify SVG Elements", async ({ page }) => {

    await page.goto(URL);
    await page.getByRole("button", {name: /Q3 bar/}).click();
    


})