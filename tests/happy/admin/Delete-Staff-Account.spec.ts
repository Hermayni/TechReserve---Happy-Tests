import { test, expect, type Page } from '@playwright/test';
import {
  clickCreatedAccountDeleteButton,
  fillDeleteSecurityConfirmation,
  loginAsAdmin,
  randomDigits
} from './delete-test-helpers';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});

test('create then delete only the generated staff account', async ({ page }: { page: Page }) => {
  const uniqueCode = `${Date.now().toString().slice(-6)}${randomDigits(2)}`;
  const firstName = 'AutoDelete';
  const lastName = `Staff${uniqueCode}`;
  const fullName = `${firstName} ${lastName}`;
  const phoneNumber = `09${randomDigits(9)}`;
  const workId = `2018${randomDigits(6)}`;

  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.getByRole('button', { name: /^Employee\b/ }).click();
  await page.getByRole('button', { name: 'Add Account', exact: true }).click();

  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Phone' }).fill(phoneNumber);
  await page.getByRole('textbox', { name: 'Work ID Number' }).fill(workId);

  await page.getByRole('button', { name: 'Create Account', exact: true }).click();

  const createdStaffRow = page.locator('tbody tr', {
    hasText: fullName
  }).first();

  await expect(createdStaffRow).toBeVisible({ timeout: 20000 });

  await clickCreatedAccountDeleteButton(createdStaffRow);
  await fillDeleteSecurityConfirmation(page);
  await page.getByRole('button', { name: 'Delete Account', exact: true }).click();

  await expect(createdStaffRow).not.toBeVisible({ timeout: 20000 });

  console.log(`Created and deleted staff account: ${fullName} | ${workId}`);
});
