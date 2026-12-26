import { test, expect, Locator } from '@playwright/test';

const URL = "https://app.thetestingacademy.com/playwright/widgets/svg";

test("Verify SVG Elements", async ({ page }) => {

    await page.goto(URL);
   const circleShape : Locator = page.locator('#circle-blue');
   await circleShape.click();

   const testOutput : string = await page.locator('#shapes-output').innerText();

   expect(testOutput).toContain("Blue circle");


})