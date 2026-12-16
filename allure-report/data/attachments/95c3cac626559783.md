# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasicstest.spec.js >> This is first test cases using playwright
- Location: tests\UIBasicstest.spec.js:5:1

# Error details

```
Error: locator.textContent: Error: strict mode violation: locator('.card-body a') resolved to 4 elements:
    1) <a href="#">iphone X</a> aka getByRole('link', { name: 'iphone X' })
    2) <a href="#">Samsung Note 8</a> aka getByRole('link', { name: 'Samsung Note' })
    3) <a href="#">Nokia Edge</a> aka getByRole('link', { name: 'Nokia Edge' })
    4) <a href="#">Blackberry</a> aka getByRole('link', { name: 'Blackberry' })

Call log:
  - waiting for locator('.card-body a')

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - navigation [ref=f1e5]:
    - link "ProtoCommerce" [ref=f1e6] [cursor=pointer]:
      - /url: "#"
    - list [ref=f1e7]:
      - listitem [ref=f1e8]:
        - link "Home" [ref=f1e9] [cursor=pointer]:
          - /url: /angularpractice
      - listitem [ref=f1e10]:
        - link "Shop" [ref=f1e11] [cursor=pointer]:
          - /url: /angularpractice/shop
  - generic [ref=f1e12]:
    - navigation [ref=f1e13]:
      - generic [ref=f1e14]:
        - link "ProtoCommerce Home" [ref=f1e15] [cursor=pointer]:
          - /url: "#"
        - list [ref=f1e17]:
          - listitem [ref=f1e18]:
            - generic [ref=f1e19] [cursor=pointer]:
              - text: Checkout ( 0 )
              - generic [ref=f1e20]: (current)
    - generic [ref=f1e22]:
      - generic [ref=f1e23]:
        - heading "Shop Name" [level=1] [ref=f1e24]
        - generic [ref=f1e25]:
          - link "Category 1" [ref=f1e26] [cursor=pointer]:
            - /url: "#"
          - link "Category 2" [ref=f1e27] [cursor=pointer]:
            - /url: "#"
          - link "Category 3" [ref=f1e28] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e29]:
        - generic [ref=f1e30]:
          - list [ref=f1e31]:
            - listitem [ref=f1e32]
            - listitem [ref=f1e33]
            - listitem [ref=f1e34]
          - listbox [ref=f1e35]:
            - img "Second slide" [ref=f1e37]
            - img "Third slide" [ref=f1e39]
          - button "Previous" [ref=f1e40] [cursor=pointer]
          - button "Next" [ref=f1e43] [cursor=pointer]
        - generic [ref=f1e46]:
          - generic [ref=f1e48]:
            - link [ref=f1e49] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e50]:
              - heading [level=4] [ref=f1e51]:
                - link "iphone X" [ref=f1e52] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e53]
              - paragraph [ref=f1e54]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e55]:
              - button "Add " [ref=f1e56] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e57]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e59]:
            - link [ref=f1e60] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e61]:
              - heading [level=4] [ref=f1e62]:
                - link "Samsung Note 8" [ref=f1e63] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e64]
              - paragraph [ref=f1e65]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e66]:
              - button "Add " [ref=f1e67] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e68]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e70]:
            - link [ref=f1e71] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e72]:
              - heading [level=4] [ref=f1e73]:
                - link "Nokia Edge" [ref=f1e74] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e75]
              - paragraph [ref=f1e76]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e77]:
              - button "Add " [ref=f1e78] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e79]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e81]:
            - link [ref=f1e82] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e83]:
              - heading [level=4] [ref=f1e84]:
                - link "Blackberry" [ref=f1e85] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e86]
              - paragraph [ref=f1e87]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e88]:
              - button "Add " [ref=f1e89] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e90]: 
              - text: ★ ★ ★ ★ ☆
    - contentinfo [ref=f1e91]:
      - paragraph [ref=f1e93]: Copyright © ProtoCommerce 2018
```

# Test source

```ts
  1   | const {test, expect} = require('@playwright/test');
  2   | const { text } = require('node:stream/consumers');
  3   | 
  4   | 
  5   | test('This is first test cases using playwright', async ({browser})=>
  6   | {
  7   |     const context = await browser.newContext({viewport: null,});
  8   |     const page = await context.newPage();
  9   | 
  10  |     const userName = page.locator('#username');
  11  |     const password = page.locator('#password');
  12  |     const submitBTN = page.locator('#signInBtn');
  13  |     const cardTitles = page.locator(".card-body a")
  14  | 
  15  |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  16  |     await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  17  |     console.log(await page.title());
  18  | 
  19  |     await userName.type("rahulshettyacademy2");
  20  |     await password.fill('Learning@830$3mK2');
  21  |     await submitBTN.click();
  22  |     console.log( await page.locator("[style*='block']").textContent());
  23  |     await expect(page.locator("[style*='block']")).toContainText('Incorrect');
  24  |     await userName.clear();
  25  |     await userName.fill("rahulshettyacademy");
  26  |     await submitBTN.click();
  27  | 
  28  |     console.log(await cardTitles.first().textContent());
  29  |     console.log(await cardTitles.nth(1).textContent());
> 30  |     console.log(await cardTitles.textContent());
      |                                  ^ Error: locator.textContent: Error: strict mode violation: locator('.card-body a') resolved to 4 elements:
  31  |     
  32  | });
  33  |                                                 //OR
  34  | 
  35  |  test("second test case", async ({page})=>
  36  |  {
  37  |      await page.goto("https://google.com");
  38  |  await expect(page).toHaveTitle('Google');
  39  |  });
  40  | 
  41  | 
  42  |  test('UI Controls', async({page}) =>
  43  | {
  44  |    const userName = page.locator('#username');
  45  |     const password = page.locator('#password');
  46  |     const submitBTN = page.locator('#signInBtn');
  47  |     const selectdropdown = page.locator('select.form-control');
  48  |     const radiobtn = page.locator('.radiotextsty');
  49  |     const popupok = page.locator('#okayBtn');
  50  |     const checkBox = page.locator('[type="checkbox"]');
  51  |     const documentLink = page.locator("[href*='documents-request']"); 
  52  |     
  53  |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  54  |     await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  55  |     console.log(await page.title());
  56  | 
  57  |     await userName.type("rahulshettyacademy");
  58  |     
  59  |     await password.fill('Learning@830$3mK2');
  60  |     await selectdropdown.selectOption('consult');
  61  |     await radiobtn.last().check();
  62  |     await expect(page.locator('.radiotextsty').last()).toBeChecked();
  63  |     console.log(await page.locator('.radiotextsty').last().isChecked());
  64  | 
  65  | 
  66  |     await popupok.click();
  67  |     await checkBox.click();
  68  |     await expect(checkBox).toBeChecked();
  69  |     await checkBox.uncheck();
  70  |     expect(await checkBox.isChecked()).toBeFalsy();
  71  |     await expect(documentLink).toHaveAttribute("class","blinkingText");
  72  | 
  73  |  //  await page.pause();
  74  |   //  await submitBTN.click();
  75  | });
  76  | 
  77  | test('Third cases- child windows handling', async({browser})=>
  78  | {
  79  |     const context = await browser.newContext();
  80  |     const page = await context.newPage();
  81  |     const documentLink = page.locator("[href*='documents-request']"); 
  82  |     const userName = page.locator('#username');
  83  | 
  84  |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  85  | 
  86  |     const [newPage] = await Promise.all([ 
  87  |          context.waitForEvent('page'),
  88  |          documentLink.click(),
  89  |         ])
  90  | 
  91  |     const text = await newPage.locator('.red').textContent();
  92  |         console.log(text);
  93  |       
  94  |       const arrayText = text.split('@')
  95  |       const domain = arrayText[1].split(' ')[0]
  96  |       console.log(domain);
  97  |       await newPage.close();
  98  |       await page.locator('#username').fill(domain);
  99  |       console.log(await page.locator('#username').inputValue());
  100 |       await page.pause();
  101 | }
  102 |  )
  103 | 
  104 | 
  105 | 
  106 | 
  107 | 
  108 | 
  109 |  test('forth test- sample', async ({page})=>
  110 |     {
  111 |       //  const context = await browser.newContext();
  112 |       //  const page = await context.newPage();
  113 |         await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  114 |     await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  115 |     console.log(await page.title());
  116 | 
  117 | 
  118 | 
  119 |  })
```