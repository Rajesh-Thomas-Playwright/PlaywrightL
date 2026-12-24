# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_WebTables\25_WT_Pagination.spec.ts >> Select a user from the second page and print user info 
- Location: tests\10_WebTables\25_WT_Pagination.spec.ts:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('next-page')
    - locator resolved to <button type="button" id="next-page" data-testid="next-page">Next ›</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test("Select a user from the second page and print user info ", async ({ page }) => {
  4  | 
  5  |     await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
  6  | 
  7  |     let name:string = 'Luca Greco';
  8  |     let row;
  9  | 
  10 |     while (true) {
  11 |         row =  page.locator("#employees-table tbody tr").filter({ hasText: name });
  12 | 
  13 |         if(await row.count()) {
  14 |             break;
  15 |         }
  16 | 
  17 |         const next = page.getByTestId('next-page');
  18 | 
  19 |         if(await next.isDisabled()){
  20 |             throw new Error ("Row not found!");
  21 |         }
  22 | 
> 23 |         await next.click();
     |                    ^ Error: locator.click: Target page, context or browser has been closed
  24 | 
  25 |     }
  26 | 
  27 |     const email = await row.locator('td[data-col="email"]').innerText();
  28 |     const country = await row.locator('td[data-col="country"]').innerText();
  29 |     console.log(email, country);
  30 | 
  31 | })
```