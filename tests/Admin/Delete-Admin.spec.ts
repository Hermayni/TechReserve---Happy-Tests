import { test, expect, type Page } from '@playwright/test';
import {
  ADMIN_EMAIL,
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

test('create then delete only the generated admin account', async ({ page }: { page: Page }) => {
  const uniqueCode = `${Date.now().toString().slice(-6)}${randomDigits(2)}`;
  const firstName = 'AutoDelete';
  const lastName = `Admin${uniqueCode}`;
  const fullName = `${firstName} ${lastName}`;
  const workId = `2019${randomDigits(6)}`;
  const adminEmail = `autodelete.admin.${uniqueCode}@feutech.edu.ph`;

  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('button', { name: 'Add Account' }).click();

  await page.getByRole('textbox', { name: 'ID Number' }).fill(workId);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Admin Email' }).fill(adminEmail);
  await page.getByRole('textbox', { name: 'Security Confirmation' })
    .fill(ADMIN_EMAIL);

  await page.getByRole('button', { name: 'Create Admin' }).click();

  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.getByRole('button', { name: /^Admin\b/ }).click();

  const createdAdminRow = page.locator('tbody tr', {
    hasText: fullName
  }).first();

  await expect(createdAdminRow).toBeVisible({ timeout: 20000 });

  await clickCreatedAccountDeleteButton(createdAdminRow);
  await fillDeleteSecurityConfirmation(page);
  await page.getByRole('button', { name: 'Delete Account', exact: true }).click();

  await expect(createdAdminRow).not.toBeVisible({ timeout: 20000 });

  console.log(`Created and deleted admin account: ${fullName} | ${adminEmail}`);
});
