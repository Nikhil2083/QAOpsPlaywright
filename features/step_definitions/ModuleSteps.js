const { Given, When, Then } = require('@cucumber/cucumber');
const { expect, request } = require('@playwright/test');
const ExcelJs = require('exceljs');
const fs = require('fs');
const path = require('path');

Given('I open the Ecommerce login page', async function () {
  await this.page.goto('https://rahulshettyacademy.com/client');
});

When('I enter Ecommerce username {string} and password {string}', async function (username, password) {
  await this.page.locator('#userEmail').fill(username);
  await this.page.locator('#userPassword').fill(password);
});

When('I submit the Ecommerce login', async function () {
  await this.page.locator('[value="Login"]').click();
  await this.page.waitForLoadState('networkidle');
});

Then('the Ecommerce product page should be visible', async function () {
  await expect(this.page.locator('.card-body').first()).toBeVisible();
});

Given('I open the practice login page', async function () {
  await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});

When('I enter practice username {string} and password {string}', async function (username, password) {
  await this.page.locator('#username').fill(username);
  await this.page.locator('#password').fill(password);
});

When('I submit the practice login', async function () {
  await this.page.locator('#signInBtn').click();
});

Then('the practice login error should contain {string}', async function (text) {
  await expect(this.page.locator('[style*=\"block\"]')).toContainText(text);
});

Then('the practice products should be visible', async function () {
  await expect(this.page.locator('.card-body a').first()).toBeVisible();
});

Given('I open the angular practice form', async function () {
  await this.page.goto('https://rahulshettyacademy.com/angularpractice/');
});

When('I select the ice cream checkbox', async function () {
  await this.page.getByLabel('Check me out if you Love IceCreams!').check();
});

When('I select the employed option', async function () {
  await this.page.getByLabel('Employed').check();
});

When('I select gender {string}', async function (gender) {
  await this.page.getByLabel('Gender').selectOption(gender);
});

When('I enter form password {string}', async function (password) {
  await this.page.getByPlaceholder('Password').fill(password);
});

When('I submit the angular form', async function () {
  await this.page.getByRole('button', { name: 'Submit' }).click();
});

Then('the success message should be visible', async function () {
  await expect(this.page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
});

When('I select the consultant dropdown option', async function () {
  await this.page.locator('select.form-control').selectOption('consult');
});

When('I select the User radio button', async function () {
  await this.page.locator('.radiotextsty').last().check();
  await expect(this.page.locator('.radiotextsty').last()).toBeChecked();
});

When('I accept the radio button popup', async function () {
  await this.page.locator('#okayBtn').click();
});

When('I check and uncheck the terms checkbox', async function () {
  const checkbox = this.page.locator('[type="checkbox"]');
  await checkbox.check();
  await expect(checkbox).toBeChecked();
  await checkbox.uncheck();
  await expect(checkbox).not.toBeChecked();
});

Then('the blinking documents link should be visible', async function () {
  await expect(this.page.locator('[href*=\"documents-request\"]')).toHaveAttribute('class', 'blinkingText');
});

Given('I open the Automation Practice page', async function () {
  await this.page.goto('https://rahulshettyacademy.com/AutomationPractice/');
});

Then('the displayed text should be visible', async function () {
  await expect(this.page.locator('#displayed-text')).toBeVisible();
});

When('I hide the displayed text', async function () {
  await this.page.locator('#hide-textbox').click();
});

Then('the displayed text should be hidden', async function () {
  await expect(this.page.locator('#displayed-text')).toBeHidden();
});

When('I confirm the alert', async function () {
  this.page.once('dialog', dialog => dialog.accept());
  await this.page.locator('#confirmbtn').click();
});

When('I hover over the mouse hover option', async function () {
  await this.page.locator('#mousehover').hover();
});

When('I open the first All Access plan in the iframe', async function () {
  const frame = this.page.frameLocator('#courses-iframe');
  await frame.locator('a:has-text("All Access plan")').first().click();
  this.iframeFrame = frame;
});

Then('the iframe plan text should be visible', async function () {
  await expect(this.iframeFrame.locator('.text h2').first()).toBeVisible({ timeout: 10000 });
});

When('I open the child document window', async function () {
  const documentLink = this.page.locator('[href*=\"documents-request\"]');
  [this.childPage] = await Promise.all([this.context.waitForEvent('page'), documentLink.click()]);
});

Then('I should copy the domain from the child window', async function () {
  const text = await this.childPage.locator('.red').textContent();
  const domain = text.split('@')[1].split(' ')[0];
  await this.childPage.close();
  await this.page.locator('#username').fill(domain);
  await expect(this.page.locator('#username')).toHaveValue(domain);
});

Given('I login to Ecommerce with the existing fixture account', async function () {
  await this.page.goto('https://rahulshettyacademy.com/client');
  await this.page.locator('#userEmail').fill('nikhilguravnkil1@gmail.com');
  await this.page.locator('#userPassword').fill('Nikhil@123');
  await this.page.locator('[value="Login"]').click();
  await this.page.waitForLoadState('networkidle');
});

Given('I login to Ecommerce with {string} and {string}', async function (username, password) {
  await this.page.goto('https://rahulshettyacademy.com/client');
  await this.page.locator('#userEmail').fill(username);
  await this.page.locator('#userPassword').fill(password);
  await this.page.locator('[value="Login"]').click();
  await this.page.waitForLoadState('networkidle');
});

When('I mock the customer orders response with no orders', async function () {
  await this.page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', async route => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { data: [], message: 'No Orders' } });
  });
});

When('I open the orders page', async function () {
  await this.page.locator('button[routerlink*=\"myorders\"]').click();
});

Then('the no orders message should be visible', async function () {
  await expect(this.page.locator('.mt-4')).toContainText(/No Orders|You have No Orders/i);
});

When('I intercept the order details request with an unauthorized order', async function () {
  await this.page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*', route =>
    route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' })
  );
});

When('I click the first order view button', async function () {
  await this.page.locator('button:has-text("View")').first().click();
});

Then('the unauthorized order message should be visible', async function () {
  await expect(this.page.getByText('You are not authorize to view this order')).toBeVisible();
});

Given('I open the Excel upload download page', async function () {
  await this.page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
});

When('I download the Excel file', async function () {
  const downloadPromise = this.page.waitForEvent('download');
  await this.page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;
  this.excelPath = path.join(process.cwd(), 'test-results', 'downloaded.xlsx');
  fs.mkdirSync(path.dirname(this.excelPath), { recursive: true });
  await download.saveAs(this.excelPath);
});

When('I update {string} price to {string}', async function (searchText, replaceText) {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile(this.excelPath);
  const worksheet = workbook.getWorksheet('Sheet1');
  let found;
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, columnNumber) => {
      if (cell.value === searchText) found = { row: rowNumber, column: columnNumber };
    });
  });
  if (!found) throw new Error(`${searchText} was not found in the downloaded Excel file`);
  worksheet.getCell(found.row, found.column + 2).value = Number(replaceText);
  await workbook.xlsx.writeFile(this.excelPath);
});

When('I upload the updated Excel file', async function () {
  await this.page.locator('#fileinput').setInputFiles(this.excelPath);
});

Then('the Mango row should contain price {string}', async function (value) {
  const row = this.page.getByRole('row').filter({ has: this.page.getByText('Mango') });
  await expect(row).toContainText(value);
});

Given('I create an Ecommerce order through API', async function () {
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
    data: { userEmail: 'nikhilguravnkil1@gmail.com', userPassword: 'Nikhil@123' }
  });
  expect(loginResponse.ok()).toBeTruthy();
  const loginJson = await loginResponse.json();
  this.apiToken = loginJson.token;

  const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
    data: { orders: [{ country: 'Cuba', productOrderedId: '6960eac0c941646b7a8b3e68' }] },
    headers: { Authorization: this.apiToken, 'Content-Type': 'application/json' }
  });
  const orderJson = await orderResponse.json();
  this.apiOrderId = orderJson.orders[0];
  await apiContext.dispose();
});

When('I open Ecommerce order history with the API token', async function () {
  await this.page.addInitScript(token => localStorage.setItem('token', token), this.apiToken);
  await this.page.goto('https://rahulshettyacademy.com/client');
  await this.page.locator('button[routerlink*=\"myorders\"]').click();
  await this.page.locator('tbody').waitFor();
});

Then('the API created order should be visible in order history', async function () {
  const rows = this.page.locator('tbody tr');
  let found = false;
  for (let i = 0; i < await rows.count(); i++) {
    const id = await rows.nth(i).locator('th').textContent();
    if (this.apiOrderId.includes(id)) { found = true; break; }
  }
  expect(found).toBeTruthy();
});

When('I capture the full page screenshot', async function () {
  fs.mkdirSync(path.join(process.cwd(), 'Screenshots'), { recursive: true });
  await this.page.screenshot({ path: 'Screenshots/cucumber-full-page.png', fullPage: true });
});

When('I capture the displayed text element screenshot', async function () {
  await this.page.locator('#displayed-text').screenshot({ path: 'Screenshots/cucumber-element.png' });
});

Then('the screenshot files should be created', async function () {
  expect(fs.existsSync(path.join(process.cwd(), 'Screenshots', 'cucumber-full-page.png'))).toBeTruthy();
  expect(fs.existsSync(path.join(process.cwd(), 'Screenshots', 'cucumber-element.png'))).toBeTruthy();
});
