import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByText('-- Select --').first().click();
  await page.getByText('-- Select --').first().click();
  await page.getByText('-- Select --').first().click();
  await page.locator('.oxd-icon.bi-caret-up-fill.oxd-select-text--arrow').click();
  await page.getByText('-- Select --').first().click();
  await page.getByText('-- Select --').nth(2).click();
  await page.getByRole('row', { name: ' Senior QA Lead Gautham Raj' }).first().click();
  await page.locator('div:nth-child(25) > .oxd-table-row > div > .oxd-table-card-cell-checkbox > .oxd-checkbox-wrapper > label > .oxd-checkbox-input').click();
  await page.locator('div:nth-child(25) > .oxd-table-row > div > .oxd-table-card-cell-checkbox > .oxd-checkbox-wrapper > label > input').check();
  await page.getByRole('listitem').filter({ hasText: 'Bilol Abdurasul' }).locator('i').click();
  await page.locator('span').filter({ hasText: 'Bilol Abdurasul' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});