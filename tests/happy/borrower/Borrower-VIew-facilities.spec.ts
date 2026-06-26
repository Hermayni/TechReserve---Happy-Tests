import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('test', async ({ page }) => {
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Email address' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'View Facilities' }).click();
  await page.getByRole('button', { name: 'Classroom photo Classroom' }).click();
  await page.getByText('Close').click();
  await page.getByRole('button', { name: 'Equipment' }).click();
  await page.getByRole('button', { name: 'sadasdas photo sadasdas' }).click();
  await page.getByText('Close').click();
});