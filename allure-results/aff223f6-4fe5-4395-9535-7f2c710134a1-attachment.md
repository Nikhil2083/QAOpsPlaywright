# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fillformwithcompressedcode.spec.js >> @Webst Client App login
- Location: tests\fillformwithcompressedcode.spec.js:6:1

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('div li').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [aria-hidden] [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
    - heading "No Products in Your Cart !" [level=1] [ref=e30]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  |  
  3  |  
  4  |  
  5  |  
  6  | test('@Webst Client App login', async ({ page }) => {
  7  |    //js file- Login js, DashboardPage
  8  |    const email = "nikhilguravnkil1@gmail.com";
  9  |    const productName = 'ZARA COAT 3';
  10 |    const products = page.locator(".card-body");
  11 |    await page.goto("https://rahulshettyacademy.com/client");
  12 |    await page.getByPlaceholder("email@example.com").fill(email);
  13 |    await page.getByPlaceholder("enter your passsword").fill("Nikhil@123");
  14 |    await page.getByRole('button',{name:"Login"}).click();
  15 |    await page.waitForLoadState('networkidle');
  16 |    await page.locator(".card-body b").first().waitFor();
  17 |    
  18 |    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
  19 |    .getByRole("button",{name:"Add to Cart"}).click();
  20 |  
  21 |    await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
  22 |     
  23 |    //await page.pause();
> 24 |    await page.locator("div li").first().waitFor();
     |                                         ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  25 |    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
  26 |  
  27 |    await page.getByRole("button",{name :"Checkout"}).click();
  28 |  
  29 |    await page.getByPlaceholder("Select Country").pressSequentially("ind");
  30 |  
  31 |    await page.getByRole("button",{name :"India"}).nth(1).click();
  32 |    await page.getByText("PLACE ORDER").click();
  33 |  
  34 |    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
  35 | });
```