# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testwww209.spec.js >> test
- Location: tests\testwww209.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'COMPUTERS', exact: true })

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://www209.faronicsbeta.com/en/Account/Login');
  5  |   await page.getByRole('textbox', { name: 'Email' }).click();
  6  |   await page.getByRole('textbox', { name: 'Email' }).fill('nikhil@sharklasers.com');
  7  |   await page.getByRole('button', { name: 'Next' }).click();
  8  |   await page.getByRole('textbox', { name: 'Password' }).click();
  9  |   await page.getByRole('textbox', { name: 'Password' }).fill('Nikhil@123');
  10 |   await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  11 |   await page.getByRole('textbox', { name: 'Password' }).click();
  12 |   await page.getByRole('textbox', { name: 'Password' }).fill('Aloha@123');
  13 |   await page.getByRole('button', { name: 'SIGN IN' }).click();
> 14 |   await page.getByRole('link', { name: 'COMPUTERS', exact: true }).click();
     |                                                                    ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  15 | });
```