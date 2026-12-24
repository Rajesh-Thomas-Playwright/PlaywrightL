# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_WebTables\22_WebTables_Filter.spec.ts >> Verify the Webtable example 1
- Location: tests\10_WebTables\22_WebTables_Filter.spec.ts:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#customers tr').filter({ hasText: 'Helen Bennett' }).nth(2)

```

# Page snapshot

```yaml
- table [ref=e2]:
  - rowgroup [ref=e3]:
    - row [ref=e4]:
      - columnheader "Company" [ref=e5]
      - columnheader "Contact" [ref=e6]
      - columnheader "Country" [ref=e7]
    - row [ref=e8]:
      - cell "Google" [ref=e9]
      - cell "Maria Anders" [ref=e10]
      - cell "Germany" [ref=e11]
    - row [ref=e12]:
      - cell "Meta" [ref=e13]
      - cell "Francisco Chang" [ref=e14]
      - cell "Mexico" [ref=e15]
    - row [ref=e16]:
      - cell "Microsoft" [ref=e17]
      - cell "Roland Mendel" [ref=e18]
      - cell "Austria" [ref=e19]
    - row [ref=e20]:
      - cell "Island Trading" [ref=e21]
      - cell "Helen Bennett" [ref=e22]
      - cell "UK" [ref=e23]
    - row [ref=e24]:
      - cell "Adobe" [ref=e25]
      - cell "Yoshi Tannamuri" [ref=e26]
      - cell "Canada" [ref=e27]
    - row [ref=e28]:
      - cell "Amazon" [ref=e29]
      - cell "Giovanni Rovelli" [ref=e30]
      - cell "Italy" [ref=e31]
```

# Test source

```ts
  1  | 
  2  | import { test, expect} from '@playwright/test';
  3  | 
  4  | test("Verify the Webtable example 1", async({page})=>{
  5  |     await page.goto("https://awesomeqa.com/webtable.html");
  6  | 
  7  |     let helenRow = page.locator('#customers tr').filter({hasText: 'Helen Bennett'})
> 8  |     let countryText = await helenRow.nth(2).innerText();
     |                                             ^ Error: locator.innerText: Test timeout of 30000ms exceeded.
  9  |     console.log(countryText);
  10 | 
  11 |     
  12 | })
```