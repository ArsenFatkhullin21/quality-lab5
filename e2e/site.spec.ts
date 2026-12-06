import { test, expect } from '@playwright/test';

test.describe('Каталог', () => {
  test('заголовок и список товаров', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Магазин/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Товары' }),
    ).toBeVisible();
    await expect(page.locator('.card')).toHaveCount(8);
  });

  test('у всех изображений есть alt', async ({ page }) => {
    await page.goto('/');
    const imgs = page.locator('img');
    for (let i = 0; i < (await imgs.count()); i++) {
      await expect(imgs.nth(i)).toHaveAttribute('alt', /.+/);
    }
  });

  test('якорная ссылка ведёт к каталогу', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Перейти к каталогу' }).click();
    await expect(page).toHaveURL(/#grid$/);
  });
});

// Задание 2: визуальное регрессионное тестирование (Playwright screenshots)
test('визуальный снимок главной страницы', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('home.png', { fullPage: true });
});
