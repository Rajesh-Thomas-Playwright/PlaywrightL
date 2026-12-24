# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_Session_Storage\Exercise_bsstackdemo.spec.ts >> Verify an Iphone12 can be purchased
- Location: tests\07_Session_Storage\Exercise_bsstackdemo.spec.ts:3:1

# Error details

```
Error: locator.fill: Error: Element is not an <input>, <textarea>, <select> or [contenteditable] and does not have a role allowing [aria-readonly]
Call log:
  - waiting for getByText('Select Username')
    - locator resolved to <div class=" css-1wa3eu0-placeholder">Select Username</div>
    - fill("demouser")
  - attempting fill action
    - waiting for element to be visible, enabled and editable
  - element was detached from the DOM, retrying
    - locator resolved to <div class=" css-1wa3eu0-placeholder">Select Username</div>
    - fill("demouser")
  - attempting fill action
    - waiting for element to be visible, enabled and editable

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e6] [cursor=pointer]:
    - img "BrowserStack" [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e12]:
        - generic [ref=e13]: Select Username
        - textbox [ref=e16]
      - generic [ref=e24]:
        - generic [ref=e25]: Select Password
        - textbox [ref=e28]
      - button "Log In" [ref=e34]
  - alert [ref=e35] [cursor=pointer]: StackDemo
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
> 9  | await userName.fill("demouser");
     |                ^ Error: locator.fill: Error: Element is not an <input>, <textarea>, <select> or [contenteditable] and does not have a role allowing [aria-readonly]
  10 | await password.fill("password");
  11 | 
  12 | let loginButton = page.getByRole("button", {name: "Log In"});
  13 | await loginButton.click();
  14 | 
  15 | })
```