# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 12_Iframe_WIndows\29_iframe.spec.ts >> Verify user can access with iframe elements
- Location: tests\12_Iframe_WIndows\29_iframe.spec.ts:3:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#frame-one').contentFrame().locator('RESULT_TextField-1')

```

# Test source

```ts
  1  | import {test, expect, FrameLocator, Locator} from '@playwright/test';
  2  | 
  3  | test("Verify user can access with iframe elements", async({page}) =>{
  4  | 
  5  |     await page.goto("https://app.thetestingacademy.com/playwright/frames/");
  6  |     
  7  |     let vehicleFrame: FrameLocator = await page.frameLocator('#frame-one');
  8  |     
> 9  |     await vehicleFrame.locator('RESULT_TextField-1').fill("Hyundai i10");
     |                                                      ^ Error: locator.fill: Target page, context or browser has been closed
  10 |     await vehicleFrame.locator('RESULT_TextField-2').fill("Lin T");
  11 |     await vehicleFrame.locator('RESULT_RadioButton-1').selectOption('Hatchback');
  12 |     await vehicleFrame.locator('RESULT_TextField-4').fill("2007");
  13 |     await vehicleFrame.locator('RESULT_TextArea-1').fill("Amazing Car");
  14 |     await vehicleFrame.getByRole("button", {name: '/Submit registration/i'}).click();
  15 | 
  16 | 
  17 | })
```