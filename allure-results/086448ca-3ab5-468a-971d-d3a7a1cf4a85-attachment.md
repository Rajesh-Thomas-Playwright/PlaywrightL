# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_Session_Storage\16_TestWingifyDashboard.spec.ts >> go directly to dashboard — Test1
- Location: tests\07_Session_Storage\16_TestWingifyDashboard.spec.ts:10:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard/
Received string:  "https://app.wingify.com/#/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    11 × locator resolved to <html lang="en" id="atomic" class="no-js">…</html>
       - unexpected value "https://app.wingify.com/#/login"

```

```yaml
- main "Application main content":
  - img "Wingify"
  - paragraph: Sign in to Wingify platform
  - list:
    - listitem:
      - text: Email address
      - textbox "Email address":
        - /placeholder: Enter email ID
        - text: thrilb93698@ofibu.com
    - listitem:
      - text: Password
      - textbox "Password":
        - /placeholder: Enter password
      - button "Toggle password visibility":
        - img
    - listitem:
      - button "Forgot Password?"
    - listitem:
      - text: Remember me
      - img
    - listitem:
      - button "Sign in"
    - listitem:
      - heading "Or" [level=6]
    - listitem:
      - button "Sign in with Google":
        - img
        - text: Sign in with Google
    - listitem:
      - button "Sign in using SSO":
        - img
        - text: Sign in using SSO
    - listitem:
      - button "Sign in with Passkey":
        - img
        - text: Sign in with Passkey
    - listitem:
      - text: Don't have an account?
      - link "Start a free trial":
        - /url: https://wingify.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage
    - listitem:
      - text: By continuing, you agree to Wingify's
      - link "Privacy policy":
        - /url: https://wingify.com/privacy-policy/?utm_medium=app&utm_source=login-page&utm_campaign=legal_privacy_login
      - text: "&"
      - link "Terms":
        - /url: https://wingify.com/terms/?utm_medium=website&utm_source=login-page&utm_campaign=legal_terms_login
      - text: .
  - paragraph: Agentic Experience Optimization Platform
  - heading "Make every digital experience relevant" [level=1]
  - img "Wingify-logo"
- img:
  - text: "'"
  - img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- iframe
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.use(
  4  |     {
  5  |         storageState: 'C:/PlaywrightL/user-session.json',
  6  |         screenshot: 'only-on-failure',
  7  |     });
  8  | 
  9  | 
  10 | test("go directly to dashboard — Test1", async ({ page }) => {
  11 |     await page.goto("https://app.wingify.com/#/dashboard/get-started?accountId=1315884");
> 12 |     await expect(page).toHaveURL(/dashboard/);
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  13 |     console.log("Dashboard loaded — no login needed ✅");
  14 |     await page.pause();
  15 | });
  16 | 
  17 | test("go directly to dashboard2 — Test2", async ({ page }) => {
  18 |     await page.goto("https://app.wingify.com/#/dashboard?accountId=1281316");
  19 |     await expect(page).toHaveURL(/dashboard/);
  20 |     console.log("Dashboard loaded — no login needed ✅");
  21 |     await page.waitForTimeout(3000);
  22 | });
  23 | 
  24 | test("go directly to dashboard3 — Test3", async ({ page }) => {
  25 |     await page.goto("https://app.wingify.com/#/dashboard?accountId=1281316");
  26 |     await expect(page).toHaveURL(/dashboard/);
  27 |     console.log("Dashboard loaded — no login needed ✅");
  28 |     await page.waitForTimeout(3000);
  29 | });
```