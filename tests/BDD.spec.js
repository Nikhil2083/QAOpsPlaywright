const { test, expect } = require('@playwright/test');

function reverseString(value) {
  return value.split('').reverse().join('');
}

test.describe('Reverse String', () => {
  test('should reverse "santosh nale"', async () => {
    const input = 'santosh nale';

    const result = reverseString(input);

    expect(result).toBe('elan hsotnas');
    console.log(result);
  });
});
