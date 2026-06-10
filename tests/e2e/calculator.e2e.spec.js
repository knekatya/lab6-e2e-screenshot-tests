const { test, expect } = require('@playwright/test');

test.describe('E2E тести калькулятора з лабораторної №3', () => {
  test('Перевірка заголовка сторінки', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Calculate/);
    await expect(page.locator('h1')).toHaveText('Calculate');
  });

  test('Користувач може додати два числа кнопками калькулятора', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: '2', exact: true }).click();
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.getByRole('button', { name: '3', exact: true }).click();
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(page.locator('#result')).toHaveValue('5');
  });

  test('Користувач може виконати множення', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: '4', exact: true }).click();
    await page.getByRole('button', { name: '*', exact: true }).click();
    await page.getByRole('button', { name: '5', exact: true }).click();
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(page.locator('#result')).toHaveValue('20');
  });

  test('Користувач може очистити поле введення', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: '9', exact: true }).click();
    await page.getByRole('button', { name: '-', exact: true }).click();
    await page.getByRole('button', { name: '4', exact: true }).click();

    await expect(page.locator('#result')).toHaveValue('9-4');

    await page.getByRole('button', { name: 'C', exact: true }).click();

    await expect(page.locator('#result')).toHaveValue('');
  });

  test('Некоректний вираз показує Error', async ({ page }) => {
    await page.goto('/');

    await page.fill('#result', '2++');
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(page.locator('#result')).toHaveValue('Error');
  });
});