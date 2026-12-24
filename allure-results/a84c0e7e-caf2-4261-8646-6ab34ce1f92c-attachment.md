# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_Session_Storage\Exercise_bsstackdemo.spec.ts >> Verify an Iphone12 can be purchased
- Location: tests\07_Session_Storage\Exercise_bsstackdemo.spec.ts:3:1

# Error details

```
Error: page.selectOption: Error: Element is not a <select> element
Call log:
  - waiting for locator('.css-1wa3eu0-placeholder')
    - locator resolved to 2 elements. Proceeding with the first one: <div class=" css-1wa3eu0-placeholder">Select Username</div>
  - attempting select option action
    - waiting for element to be visible and enabled

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e6]:
    - img "BrowserStack" [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e12]:
        - generic [ref=e13]: Select Username
        - textbox [ref=e16]
      - generic [ref=e24]:
        - generic [ref=e25]: Select Password
        - textbox [ref=e28]
      - button "Log In" [ref=e34] [cursor=pointer]
  - alert [ref=e35]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test ("Verify an Iphone12 can be purchased", async({ page}) =>{
  4  | 
  5  | await page.goto(" https://bstackdemo.com/signin");
  6  | let userName = page.getByText("Select Username");
  7  | let password = page.getByText("Select Password");
  8  | 
> 9  | await page.selectOption('.css-1wa3eu0-placeholder',"demouser")
     |            ^ Error: page.selectOption: Error: Element is not a <select> element
  10 | //await password.selectText("testingisfun99");
  11 | 
  12 | let loginButton = page.getByRole("button", {name: "Log In"});
  13 | await loginButton.click();
  14 | 
  15 | })
```