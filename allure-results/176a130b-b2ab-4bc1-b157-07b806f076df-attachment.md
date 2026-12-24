# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_Session_Storage\Exercise_bsstackdemo.spec.ts >> Verify an Iphone12 can be purchased
- Location: tests\07_Session_Storage\Exercise_bsstackdemo.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.check: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('option', { name: 'demouser' })
  - operation was aborted: Test timeout of 30000ms exceeded.

```

# Page snapshot

```yaml
- generic [ref=f12e1]:
  - generic [ref=f12e6]:
    - img "BrowserStack" [ref=f12e8]
    - generic [ref=f12e9]:
      - generic [ref=f12e10]:
        - generic [ref=f12e11]: option demouser focused, 0 of 1. 5 results available. Use Up and Down to choose options, press Enter to select the currently focused option, press Escape to exit the menu, press Tab to select the option and exit the menu.
        - generic [ref=f12e14]:
          - generic [ref=f12e15]: Select Username
          - textbox [active] [ref=f12e18]
        - generic [ref=f12e26]:
          - generic [ref=f12e28]:
            - generic [ref=f12e29]: Accepted usernames are
            - generic [ref=f12e30]: "5"
          - generic [ref=f12e31]:
            - generic [ref=f12e32]: demouser
            - generic [ref=f12e33]: image_not_loading_user
            - generic [ref=f12e34]: existing_orders_user
            - generic [ref=f12e35]: fav_user
            - generic [ref=f12e36]: locked_user
      - generic [ref=f12e39]:
        - generic [ref=f12e40]: Select Password
        - textbox [ref=f12e43]
      - button "Log In" [ref=f12e49] [cursor=pointer]
  - alert [ref=f12e50]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test ("Verify an Iphone12 can be purchased", async({ page}) =>{
  4  | 
  5  | await page.goto(" https://bstackdemo.com/signin");
  6  | let userName = page.getByText("Select Username");
  7  | //let password = page.getByText("Select Password");
  8  | await userName.click();
> 9  | await page.getByRole('option', {  name: 'demouser' }).check();
     |                                                       ^ Error: locator.check: Test timeout of 30000ms exceeded.
  10 | 
  11 | //await page.selectOption('.css-1wa3eu0-placeholder',"demouser")
  12 | //await password.selectText("testingisfun99");
  13 | 
  14 | //let loginButton = page.getByRole("button", {name: "Log In"});
  15 | //await loginButton.click();
  16 | 
  17 | //page.getByRole('option', { name: 'demouser' })
  18 | 
  19 | })
```