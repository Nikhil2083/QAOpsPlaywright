# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientAppPO.spec.js >> @API Client App login for ZARA COAT 3
- Location: tests\ClientAppPO.spec.js:11:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.hero-primary')
Expected: " Thankyou for the order. "
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('.hero-primary') with timeout 5000ms
  - waiting for locator('.hero-primary')

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart 1"
    - listitem:
      - button "Sign Out"
- text: "ZARA COAT 3 $ 11500 Quantity: 1"
- list:
  - listitem: Apple phone
- text: Payment Method Credit Card Paypal SEPA Invoice Personal Information Credit Card Number
- textbox: 4542 9931 9292 2293
- text: Expiry Date
- combobox:
  - option "01" [selected]
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
  - option "13"
  - option "14"
  - option "15"
  - option "16" [selected]
  - option "17"
  - option "18"
  - option "19"
  - option "20"
  - option "21"
  - option "22"
  - option "23"
  - option "24"
  - option "25"
  - option "26"
  - option "27"
  - option "28"
  - option "29"
  - option "30"
  - option "31"
- text: CVV Code ?
- textbox
- text: Name on Card
- textbox
- text: Apply Coupon
- textbox
- button "Apply Coupon"
- text: Shipping Information nikhilguravnkil1@gmail.com
- textbox: nikhilguravnkil1@gmail.com
- textbox "Select Country": India
- text: Place Order
```

# Test source

```ts
  1  | const { expect } = require("@playwright/test");
  2  | 
  3  | class OrdersReviewPage
  4  | {
  5  | constructor(page)
  6  | {
  7  |     this.page = page;
  8  | this.country = page.locator("[placeholder*='Country']");
  9  | this.dropdown = page.locator(".ta-results");
  10 | this.emailId = page.locator(".user__name [type='text']").first();
  11 | this.submit =  page.locator(".action__submit");
  12 | this.orderConfirmationText = page.locator(".hero-primary");
  13 | this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
  14 | 
  15 | }
  16 | async searchCountryAndSelect(countryCode,countryName)
  17 | {
  18 | 
  19 |     await this.country.type(countryCode,{delay:100});
  20 |     await this.dropdown.waitFor();
  21 |     const optionsCount = await this.dropdown.locator("button").count();
  22 |     for(let i =0;i< optionsCount; ++i)
  23 |     {
  24 |       const  text =  await this.dropdown.locator("button").nth(i).textContent();
  25 |         if(text.trim() === countryName)
  26 |         {
  27 |            await this.dropdown.locator("button").nth(i).click();
  28 |            break;
  29 |         }
  30 |     }
  31 | 
  32 | }
  33 | 
  34 | async VerifyEmailId(username)
  35 | {
  36 |     await expect(this.emailId).toHaveText(username);
  37 | }
  38 | 
  39 | async SubmitAndGetOrderId()
  40 | {
  41 |  await this.submit.click();
> 42 |  await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
     |                                           ^ Error: expect(locator).toHaveText(expected) failed
  43 |  return await this.orderId.textContent();
  44 | }
  45 | }
  46 | module.exports = {OrdersReviewPage};
  47 |    
```