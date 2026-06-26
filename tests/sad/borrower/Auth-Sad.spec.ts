import { test, expect } from '@playwright/test';
import { APP_URL } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sad login - wrong email does not sign in', async ({ page }) => {
  await page.goto(`${APP_URL}/clerk-login`);

  await page.getByRole('textbox', { name: 'Email address' })
    .fill(`wrong-user-${Date.now()}@fit.edu.ph`);
  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page).toHaveURL(/clerk-login|sign-in|login/i);
  await expect(
    page.getByRole('textbox', { name: 'Email address' })
  ).toBeVisible();
});

test('sad login - wrong password does not sign in', async ({ page }) => {
  await page.goto(`${APP_URL}/clerk-login`);

  await page.getByRole('textbox', { name: 'Email address' })
    .fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill(`WrongPassword-${Date.now()}`);
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page).toHaveURL(/clerk-login|sign-in|login/i);
  await expect(
    page.getByRole('textbox', { name: 'Password Show password' })
  ).toBeVisible();
});
