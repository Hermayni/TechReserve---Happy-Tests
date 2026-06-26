import { test, expect, type Page } from '@playwright/test';
import { generateSignUpData } from '../../happy/borrower/signup-helpers';
import { APP_URL, expectUrlToStay } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});


async function openSignUp(page: Page) {
  await page.goto(`${APP_URL}/clerk-login`);
  await page.getByRole('link', { name: 'Sign up' }).click();
}

test('sad sign up - invalid email is rejected', async ({ page }) => {
  const data = generateSignUpData();

  await openSignUp(page);
  await page.getByRole('textbox', { name: 'First Name' }).fill(data.firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lastName);
  await page.fill('#idNumber', data.idNumber);
  await page.locator('select#department').selectOption({ label: data.department });
  await page.fill('#fitEmailAddress', 'not-a-fit-email');
  await page.fill('#password', data.password);
  await page.fill('#confirmPassword', data.password);
  await page.check('input[type=checkbox]');

  const urlBefore = page.url();
  await page.getByRole('button', { name: 'Create account' }).click();

  await expectUrlToStay(page, urlBefore);
  await expect(page.locator('#fitEmailAddress')).toBeVisible();
});

test('sad sign up - password mismatch is rejected', async ({ page }) => {
  const data = generateSignUpData();

  await openSignUp(page);
  await page.getByRole('textbox', { name: 'First Name' }).fill(data.firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lastName);
  await page.fill('#idNumber', data.idNumber);
  await page.locator('select#department').selectOption({ label: data.department });
  await page.fill('#fitEmailAddress', data.email);
  await page.fill('#password', data.password);
  await page.fill('#confirmPassword', `${data.password}Wrong`);
  await page.check('input[type=checkbox]');

  const urlBefore = page.url();
  await page.getByRole('button', { name: 'Create account' }).click();

  await expectUrlToStay(page, urlBefore);
  await expect(page.locator('#confirmPassword')).toBeVisible();
});

test('sad faculty sign up - missing terms blocks account creation', async ({ page }) => {
  const data = generateSignUpData();

  await openSignUp(page);
  await page.fill('#firstName', data.firstName);
  await page.fill('#lastName', data.lastName);
  await page.fill('#idNumber', data.idNumber);
  await page.locator('select#department').selectOption({ label: data.department });
  await page.fill('#fitEmailAddress', data.email);
  await page.fill('#password', data.password);
  await page.fill('#confirmPassword', data.password);
  await page.locator('select#role').selectOption({ label: 'Faculty' });

  const createAccountButton = page.getByRole('button', { name: 'Create account' });

  await expect(createAccountButton).toBeDisabled();
});
