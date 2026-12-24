# Searching a Paginated Web Table

## Problem statement

Find the employee named **Luca Greco** in the paginated employees table. Once found, read the employee's role from the third cell and email from the fourth cell. If the employee is not on the current page, move to the next page and search again. If there are no more pages, the test should report that the employee was not found.

This is the goal of the second test in [Excercise_Webtable.spec.ts](../tests/10_WebTables/Excercise_Webtable.spec.ts).

## What the original code is trying to do

The code creates a locator for a table row containing the requested name. It intends to:

1. Check whether the employee is on the current page.
2. Read the role and email if a matching row is found.
3. Otherwise, click the next-page button and search again.
4. Report that the employee does not exist when there are no more pages.

## Why the current logic does not work

- `if (row)` checks whether the JavaScript variable contains a Locator object. `page.locator(...)` returns a Locator object even when it matches zero rows, so this condition is true; it does not check whether an employee row was found.
- Because that condition is true, the code sets `userFound` to `true` and tries to read cell text. If there is no matching row, those reads time out instead of going to the `else` branch.
- The loop condition is `while (userFound)`, but the not-found branch leaves `userFound` false. That would end the loop after its first pass, even if the locator check were corrected.
- The row locator is assigned twice in the success branch; the second assignment repeats the first without changing what is being searched.
- A visible next-page button might be disabled. Check that it is enabled before clicking.

## A corrected pattern

```ts
import { test, expect } from "@playwright/test";

test("Find an employee across table pages", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

  const userToFind = "Luca Greco";
  const tableRows = page.locator("#employees-table tbody tr");
  const nextButton = page.locator("#next-page");

  let userRole: string | undefined;
  let userEmail: string | undefined;

  while (true) {
    const matchingRows = tableRows.filter({ hasText: userToFind });
    const matchCount = await matchingRows.count();

    if (matchCount > 0) {
      await expect(matchingRows).toHaveCount(1);

      const userRow = matchingRows.first();
      userRole = await userRow.locator("td").nth(2).innerText();
      userEmail = await userRow.locator("td").nth(3).innerText();
      break;
    }

    if (!(await nextButton.isVisible()) || !(await nextButton.isEnabled())) {
      break;
    }

    const firstRowBeforeClick = await tableRows.first().innerText();
    await nextButton.click();

    // Wait for the table to show the next page before searching again.
    await expect(tableRows.first()).not.toHaveText(firstRowBeforeClick);
  }

  expect(userRole, `Employee "${userToFind}" was not found`).toBeDefined();
  expect(userEmail, `Employee "${userToFind}" was not found`).toBeDefined();

  console.log({ userToFind, userRole, userEmail });
});
```

The example assumes the first row's text changes between pages. If the application provides a page number or another stable pagination indicator, waiting for that indicator to change is preferable.

## Reusable pattern

For any paginated search, follow this sequence:

1. **Inspect the current page:** locate the matching item and check its actual match count with `await locator.count()`.
2. **Handle a match:** verify it is unique, then read or act on it.
3. **Handle no match:** check whether a next-page control exists and is enabled.
4. **Advance and synchronize:** click next, then wait for a reliable indicator that the page changed.
5. **Stop clearly:** if there is no next page, fail the test or return an explicit not-found result.

The key distinction is that a Playwright `Locator` describes how to find an element; it is not the element itself and its truthiness does not tell you whether it matched anything. Use locator queries or Playwright assertions to check the page state.
