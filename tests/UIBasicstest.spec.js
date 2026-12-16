const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');


test('This is first test cases using playwright', async ({browser})=>
{
    const context = await browser.newContext({viewport: null,});
    const page = await context.newPage();

    const userName = page.locator('#username');
    const password = page.locator('#password');
    const submitBTN = page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    console.log(await page.title());

    await userName.type("rahulshettyacademy2");
    await password.fill('Learning@830$3mK2');
    await submitBTN.click();
    console.log( await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.clear();
    await userName.fill("rahulshettyacademy");
    await submitBTN.click();

    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    console.log(await cardTitles.textContent());
    
});
                                                //OR

 test("second test case", async ({page})=>
 {
     await page.goto("https://google.com");
 await expect(page).toHaveTitle('Google');
 });


 test('UI Controls', async({page}) =>
{
   const userName = page.locator('#username');
    const password = page.locator('#password');
    const submitBTN = page.locator('#signInBtn');
    const selectdropdown = page.locator('select.form-control');
    const radiobtn = page.locator('.radiotextsty');
    const popupok = page.locator('#okayBtn');
    const checkBox = page.locator('[type="checkbox"]');
    const documentLink = page.locator("[href*='documents-request']"); 
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    console.log(await page.title());

    await userName.type("rahulshettyacademy");
    
    await password.fill('Learning@830$3mK2');
    await selectdropdown.selectOption('consult');
    await radiobtn.last().check();
    await expect(page.locator('.radiotextsty').last()).toBeChecked();
    console.log(await page.locator('.radiotextsty').last().isChecked());


    await popupok.click();
    await checkBox.click();
    await expect(checkBox).toBeChecked();
    await checkBox.uncheck();
    expect(await checkBox.isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");

 //  await page.pause();
  //  await submitBTN.click();
});

test('Third cases- child windows handling', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const documentLink = page.locator("[href*='documents-request']"); 
    const userName = page.locator('#username');

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const [newPage] = await Promise.all([ 
         context.waitForEvent('page'),
         documentLink.click(),
        ])

    const text = await newPage.locator('.red').textContent();
        console.log(text);
      
      const arrayText = text.split('@')
      const domain = arrayText[1].split(' ')[0]
      console.log(domain);
      await newPage.close();
      await page.locator('#username').fill(domain);
      console.log(await page.locator('#username').inputValue());
      await page.pause();
}
 )






 test('forth test- sample', async ({page})=>
    {
      //  const context = await browser.newContext();
      //  const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    console.log(await page.title());



 })