import { test, expect } from '@playwright/test';
import { generateSignUpData } from './signup-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sign up faculty with randomized data', async ({ page }) => {
  const signUpData = generateSignUpData();

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.fill('#firstName', signUpData.firstName);
  await page.fill('#lastName', signUpData.lastName);
  await page.fill('#idNumber', signUpData.idNumber);

  const departmentSelect = page.locator('select#department');
  await expect(departmentSelect).toBeVisible({ timeout: 10000 });
  await departmentSelect.selectOption({ label: signUpData.department });

  await page.fill('#fitEmailAddress', signUpData.email);
  await page.fill('#password', signUpData.password);
  await page.fill('#confirmPassword', signUpData.password);
  await page.locator('select#role').selectOption({ label: 'Faculty' });
  await page.check('input[type=checkbox]');
  await page.getByRole('button', { name: 'Create account' }).click();

  await expect(page).toHaveURL(/sign-up|signup|welcome|dashboard/);
});