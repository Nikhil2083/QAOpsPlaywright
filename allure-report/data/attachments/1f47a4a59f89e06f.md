# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasicstest.spec.js >> This is first test cases using playwright
- Location: tests\UIBasicstest.spec.js:5:1

# Error details

```
TimeoutError: locator.type: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('#username')
    - locator resolved to <input type="text" id="username" name="username" class="form-control"/>
  - elementHandle.type("rahulshettyacademy2")

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - link "Free Access to InterviewQues/ResumeAssistance/Material" [ref=e3] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/documents-request
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e4] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - generic [ref=e5]:
    - heading [level=3] [ref=e6]
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]: "Username:"
        - textbox "Username:" [active] [ref=e17]: rahulshettyacadem
      - generic [ref=e18]:
        - generic [ref=e19]: "Password:"
        - textbox "Password:" [ref=e20]
      - generic [ref=e22]:
        - generic [ref=e23] [cursor=pointer]:
          - text: Admin
          - radio "Admin" [checked] [ref=e24]
        - generic [ref=e26] [cursor=pointer]:
          - text: User
          - radio "User" [ref=e27]
      - combobox [ref=e30]:
        - option "Student" [selected]
        - option "Teacher"
        - option "Consultant"
      - generic [ref=e31]:
        - generic [ref=e32]:
          - checkbox "I Agree to the terms and conditions" [ref=e34]
          - generic [ref=e35]:
            - text: I Agree to the
            - link "terms and conditions" [ref=e36]:
              - /url: "#"
        - button "Sign In" [ref=e37] [cursor=pointer]
      - paragraph [ref=e39]:
        - text: (username is
        - generic [ref=e40]: rahulshettyacademy
        - text: and Password is
        - generic [ref=e41]: Learning@830$3mK2
        - text: )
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
> 19  |     await userName.type("rahulshettyacademy2");
      |                    ^ TimeoutError: locator.type: Timeout 10000ms exceeded.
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
  30  |     console.log(await cardTitles.textContent());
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