# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 09_Multiple_Elelment_Filter\18_ME.spec.ts >> Basic verify how to handle multiple elements
- Location: tests\09_Multiple_Elelment_Filter\18_ME.spec.ts:3:1

# Error details

```
Error: locator.allInnerTexts: Execution context was destroyed, most likely because of a navigation
```

# Test source

```ts
  1  | import { test, expect} from '@playwright/test';
  2  | 
  3  | test("Basic verify how to handle multiple elements", async({page})=>{
  4  | 
  5  |     page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
  6  | 
> 7  |     const rightPanelLinks: string[] = await page.locator('a.list-group-item').allInnerTexts();
     |                                                                               ^ Error: locator.allInnerTexts: Execution context was destroyed, most likely because of a navigation
  8  |     console.log(rightPanelLinks.count());
  9  | 
  10 |     for(const link of rightPanelLinks){
  11 |         console.log(link);
  12 |     }
  13 | 
  14 |     for (const linktext of rightPanelLinks) {
  15 |         if (linktext === "Forgotten Password"){
  16 |             await page.getByText("linktext").first().click();
  17 |         }
  18 |         
  19 |     }
  20 | 
  21 | 
  22 | });
```