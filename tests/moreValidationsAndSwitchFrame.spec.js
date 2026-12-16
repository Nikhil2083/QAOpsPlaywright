const {test, expect} = require("@playwright/test");


test("@Web popup validations", async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    //how to handle alerts
    page.on('dialog',dialog => dialog.accept());
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();
    
    //for switch iframe- main frame to child frame the use following code

    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator('a:has-text("All Access plan")').first().click();
   
    const h2 = framePage.locator('.text h2');
await h2.waitFor({ state: 'visible', timeout: 10000 });

const textCheck = await h2.textContent();
console.log(textCheck.split(" ")[1]);
    

});