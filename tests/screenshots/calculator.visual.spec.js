const { test, expect } = require('@playwright/test');

test.describe('Screenshot тести калькулятора з лабораторної №3', () => {
  test('Перевірка вигляду всієї сторінки калькулятора', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveScreenshot('calculator-page.png');
  });

  test('Перевірка вигляду блоку калькулятора', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.calculator')).toHaveScreenshot('calculator-widget.png');
  });
});