const {test, expect} = require('@playwright/test');

test('This is the first Task', async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    const emailId = await page.locator('#userEmail');
    const password = await page.locator('#userPassword');
    const logIn = await page.locator('[id="login"]');
   // const errormsg = await page.locator('[method="post"]');
   // const errormsg1 = await page.locator('[action="https://www.facebook.com/tr/"]');

   const register = await page.locator('[class="text-reset"]');
   const frametitle = await page.locator('[class="login-title"]')
   const fName = await page.locator('[id="firstName"]');
   const lName = await page.locator('[id="lastName"]');
     const emailr = page.locator('[id="userEmail"]');
   const phoneno = page.locator('[id="userMobile"]');
const selectEngineer = await page.locator('[formcontrolname="occupation"]');
   const selectMale = await page.locator('[value="Male"]');
       const pwd = await page.locator('[id="userPassword"]');
    const cpwd = await page.locator('[id="confirmPassword"]');
    const checkBox = await page.locator('[type="checkbox"]');
    const login = await page.locator('[id="login"]');
    const cards = await page.locator('.card-body b');

    await page.goto("https://rahulshettyacademy.com/client/");
    await expect(page).toHaveTitle("Let's Shop");
    console.log("This is the page title of the page: "+ await page.title());
   await emailId.type("nikhilguravnkil1@gmail.com");
   await password.fill("Nikhil@123");
   //await logIn.click();

    

   // await expect(errormsg).toBeVisible();

    // await register.click();
    // await expect(frametitle).toContainText('Register');
    // console.log(await frametitle.first().textContent());

    // await fName.fill('Nikhil');
    // await lName.fill('Gurav');
    // await emailr.fill('nikhilguravnkil1@gmail.com');
    // await phoneno.fill('8888322083');
    // await selectEngineer.selectOption({label: 'Engineer'});
    //  await selectMale.click();

    // await pwd.fill('Nikhil@123');
    // await cpwd.fill('Nikhil@123');
    // await checkBox.click();
     await login.click();

    await page.waitForLoadState('networkidle');
     //OR if this step not work then use this script
   //  await cards.first().waitFor();
     
      
 //  console.log( await cards.first().textContent());
 // console.log(await cards.nth(1).textContent());
    const title1 = await cards.allTextContents();
 console.log(title1);



});    

test('Task second: add to cart and buy the product and verify it using oreder id', async({page}) =>
{
   //const context = browser.newContext();
   //const page = await context.newPage();
   const email = ('nikhilguravnkil1@gmail.com');
   const userName = await page.locator('#userEmail');
   const pass = await page.locator('#userPassword');
   
   const logIn = await page.locator('#login');
   const products = await page.locator('.card-body');
   const productName = 'ZARA COAT 3';
    const ccnumber =  await page.locator("input[value='4542 9931 9292 2293']");
    const Expirydate = await page.locator("[class='input ddl']");
   const cvvCode = await page.locator("[class='input txt']");
   const applyCoupon = await page.locator("[name='coupon']");
   const applycouponbtn = await page.locator("[type='submit']");
   //const countryInput = page.locator('input[placeholder="Select Country"]');
   const placeOrder = page.locator("a:has-text('PLACE ORDER')");
   const orders = page.locator("button[routerlink*='myorders']");

   await page.goto('https://rahulshettyacademy.com/client');

   await userName.fill(email);
   await pass.fill('Nikhil@123');
   await logIn.click();
   await page.waitForLoadState('networkidle');
   await page.locator('.card-body b').last().waitFor();
   const titles = await page.locator('.card-body b').allTextContents();
   console.log(titles);

   const count = await products.count();
   for(let i = 0; i < count; ++i){
     if( await products.nth(i).locator("b").textContent() === productName)
      {
      await products.nth(i).locator("text= Add To Cart").click();
      break;
     }
   }

   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();

   await page.locator("text=Checkout").click();
  await ccnumber.clear('');
  await ccnumber.fill('1234567890123456');
  await Expirydate.first().selectOption({value: '12'});
  await Expirydate.last().selectOption({value: '24'});
await cvvCode.first().fill('123');
await cvvCode.last().fill('Airtel Axis Bank');
//await applyCoupon.fill('Nikhil2083');
//await applycouponbtn.click();
//await applyCoupon.clear('');


const countryInput = page.locator('input[placeholder*="Country"]');
await countryInput.pressSequentially('India',{delay: 150});


//from to
const dropdown = page.locator(".ta-results");
await dropdown.waitFor();
const optionCount = await dropdown.locator("button").count();

for(let i=0; i<optionCount; i++)
{
   const text = await dropdown.locator("button").nth(i).textContent();
   if(text === " India")
   {
      await dropdown.locator("button").nth(i).click();
      break;
   }

}
//from here

//OR  can you this commented code for click on visible india text 

//await page.getByText('India', { exact: true }).click();     


await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

await placeOrder.click();

await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderId);

await orders.click();

await page.locator("tbody").waitFor();

const rows = await page.locator("tbody tr");



for(let i=0; i<await rows.count();i++)
{
   const roworderId = await rows.nth(i).locator("th").textContent();
   if(orderId.includes(roworderId))
   {  
      await rows.nth(i).locator("button").first().click();
      
      break;
      
   }

}
console.log("clicked for this order id: ", orderId);



const orderIdDetails = await page.locator("[class*='col-text']").textContent();

expect(orderId.includes(orderIdDetails)).toBeTruthy();




   await page.pause();



}
);
