const{test, expect} = require('@playwright/test');
const{customtest} = require('../utils/fixtures');



customtest('Screenshot & partiallyscreenshot', async({authenticatedPage})=>
{
    await authenticatedPage.screenshot({path:'Screenshots/screenshot.png'});
    await authenticatedPage.locator('[class="card"]').nth(1).screenshot({path:'Screenshots/partiallyscreenshot.png'});

});

test('Screenshot & Visual comparision', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator('#displayed-text').screenshot({path: 'Screenshots/P1.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:'Screenshots/s1.png'});
    await expect(page.locator('#displayed-text')).toBeHidden();

});

test('Verify the snapshot are same or not', async({page})=>
{
    await page.goto('https://www209.faronicsbeta.com/en/SiteAdmin/Login');
    expect(await page.screenshot({path:'Screenshots/s2.png'})).toMatchSnapshot({path:'Screenshots/s2.png'});
});