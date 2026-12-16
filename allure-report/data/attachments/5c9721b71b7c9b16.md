# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TakeaScreenShot.spec.js >> Verify the snapshot are same or not
- Location: tests\TakeaScreenShot.spec.js:24:1

# Error details

```
Error: A snapshot doesn't exist at K:\Playwright\PlayWrightAutomation\tests\TakeaScreenShot.spec.js-snapshots\Verify-the-snapshot-are-same-or-not-1-safari-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e9]:
    - generic [ref=e10]:
      - textbox "Email" [active] [ref=e12]
      - textbox "Password" [ref=e14]
      - button "SIGN IN" [ref=e16] [cursor=pointer]
    - link "Forgot Password?" [ref=e19] [cursor=pointer]:
      - /url: /en/SiteAdmin/ForgotPassword
  - generic [ref=e21]:
    - generic [ref=e22]:
      - text: Copyright © 2026
      - link "Faronics Corporation." [ref=e23] [cursor=pointer]:
        - /url: http://www.faronics.com
      - text: All rights reserved. |
      - link "Terms of Service" [ref=e24] [cursor=pointer]:
        - /url: http://upd.faronicslabs.com/req/FCCRedirector.aspx?id=2524
      - text: "|"
      - link "Privacy Policy" [ref=e25] [cursor=pointer]:
        - /url: http://upd.faronicslabs.com/req/FCCRedirector.aspx?id=2517
      - text: "|"
      - link "Product Data & Privacy" [ref=e26] [cursor=pointer]:
        - /url: http://upd.faronicslabs.com/req/FCCRedirector.aspx?id=2510
    - generic [ref=e27]:
      - text: Powered by
      - img "DFEC" [ref=e28]
```

# Test source

```ts
  1  | const{test, expect} = require('@playwright/test');
  2  | const{customtest} = require('../utils/fixtures');
  3  | 
  4  | 
  5  | 
  6  | customtest('Screenshot & partiallyscreenshot', async({authenticatedPage})=>
  7  | {
  8  |     await authenticatedPage.screenshot({path:'Screenshots/screenshot.png'});
  9  |     await authenticatedPage.locator('[class="card"]').nth(1).screenshot({path:'Screenshots/partiallyscreenshot.png'});
  10 | 
  11 | });
  12 | 
  13 | test('Screenshot & Visual comparision', async({page})=>
  14 | {
  15 |     await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  16 |     await expect(page.locator("#displayed-text")).toBeVisible();
  17 |     await page.locator('#displayed-text').screenshot({path: 'Screenshots/P1.png'});
  18 |     await page.locator("#hide-textbox").click();
  19 |     await page.screenshot({path:'Screenshots/s1.png'});
  20 |     await expect(page.locator('#displayed-text')).toBeHidden();
  21 | 
  22 | });
  23 | 
  24 | test('Verify the snapshot are same or not', async({page})=>
  25 | {
  26 |     await page.goto('https://www209.faronicsbeta.com/en/SiteAdmin/Login');
> 27 |     expect(await page.screenshot({path:'Screenshots/s2.png'})).toMatchSnapshot({path:'Screenshots/s2.png'});
     |                                                                ^ Error: A snapshot doesn't exist at K:\Playwright\PlayWrightAutomation\tests\TakeaScreenShot.spec.js-snapshots\Verify-the-snapshot-are-same-or-not-1-safari-win32.png, writing actual.
  28 | });
```