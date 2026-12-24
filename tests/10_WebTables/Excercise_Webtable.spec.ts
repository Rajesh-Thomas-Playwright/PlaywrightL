import { test, expect } from '@playwright/test'

test("Select a user from the webtable to delete", async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    let employeeTableRowKabir = page.locator('#employee-table tbody tr').filter({ hasText: "Kabir.Khan" });

    let delChekBoxKabir = employeeTableRowKabir.locator('td').nth(0);
    console.log(await delChekBoxKabir.innerText());

    await delChekBoxKabir.click();

})

test("Select a user from the second page and print user info ", async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

    const userToFind = "Luca Greco";
    const nextButton = page.locator("#next-page");

    while (true) {
        const row = page
            .locator("#employees-table tbody tr")
            .filter({ hasText: userToFind });

        if (await row.count() > 0) {
            const userRole = await row.first().locator("td").nth(2).innerText();
            const userEmail = await row.first().locator("td").nth(3).innerText();
            break;
        }

        if (!(await nextButton.isVisible()) || !(await nextButton.isEnabled())) {
            console.log(`User ${userToFind} does not exist!`);
            break;
        }

        await nextButton.click();
    }




})