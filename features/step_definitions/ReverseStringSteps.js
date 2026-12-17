const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

function reverseString(value) {
  return value.split('').reverse().join('');
}

Given('I have the string {string}', async function (input) {
  this.input = input;
});

When('I reverse the string', async function () {
  this.result = reverseString(this.input);
});

Then('the result should be {string}', async function (expected) {
  expect(this.result).toBe(expected);
});
