import { test, expect } from '@playwright/test';
import { generateSignUpData, SUPPORTING_FILE_PATH } from './signup-helpers';

test('sign up with randomized data', async ({ page }) => {
  const data = generateSignUpData();

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('link', { name: 'Sign up' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill(data.firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lastName);
  await page.fill('#idNumber', data.idNumber);
  const departmentSelect = page.locator('select#department');
  await expect(departmentSelect).toBeVisible({ timeout: 10000 });
  await departmentSelect.selectOption({ label: data.department });
  await page.fill('#fitEmailAddress', data.email);
  await page.fill('#password', data.password);
  await page.fill('#confirmPassword', data.password);

  await page.locator('input#studentSupportingFile').setInputFiles(SUPPORTING_FILE_PATH);
  await page.check('input[type=checkbox]');
  await page.getByRole('button', { name: 'Create account' }).click();

  await expect(page).toHaveURL(/.*(clerk-login|signup|sign-up|dashboard|success|welcome).*/, { timeout: 15000 });
  await expect(page.locator('text=/Account created|Welcome/i').first()).toBeVisible({ timeout: 15000 });

  console.log('Created account with:', data);
});