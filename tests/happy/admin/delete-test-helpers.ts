import { expect, type Locator, type Page } from '@playwright/test';

export const ADMIN_EMAIL = 'ovmiranda@feutech.edu.ph';
export const ADMIN_PASSWORD = 'admin123';
export const APP_URL = 'https://techreserve.farahkenawy.codes';

export async function loginAsAdmin(page: Page) {
  await page.goto(APP_URL);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill(ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill(ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

export async function fillDeleteSecurityConfirmation(page: Page) {
  const modal = page.locator(
    '.manage-facilities-modal-overlay:visible, .manage-accounts-modal-overlay:visible, [role="dialog"]:visible'
  ).last();

  await expect(modal).toBeVisible({ timeout: 15000 });

  const adminEmailInput = page.getByRole('textbox', {
    name: /Admin email confirmation|Type your admin email/i
  });

  const adminPasswordInput = page.getByRole('textbox', {
    name: /Admin password confirmation|Type your admin password to/i
  });

  await expect(adminEmailInput).toBeVisible({ timeout: 15000 });
  await adminEmailInput.click();
  await adminEmailInput.fill(ADMIN_EMAIL);
  await expect(adminEmailInput).toHaveValue(ADMIN_EMAIL);

  await expect(adminPasswordInput).toBeVisible({ timeout: 15000 });
  await adminEmailInput.press('Tab');
  await adminPasswordInput.fill(ADMIN_PASSWORD);
  await expect(adminPasswordInput).toHaveValue(ADMIN_PASSWORD);
}

export async function clickCreatedItemDeleteButton(
  page: Page,
  itemName: string,
  deleteButton: string | RegExp
) {
  const itemContainer = page.getByText(itemName, { exact: true }).locator(
    'xpath=ancestor::*[.//button][1]'
  );

  await expect(itemContainer).toBeVisible({ timeout: 20000 });
  await itemContainer.getByRole('button', { name: deleteButton }).click();
}

export async function clickCreatedEquipmentDeleteButton(
  page: Page,
  equipmentName: string
) {
  const equipmentCard = page.getByText(equipmentName, { exact: true }).locator(
    'xpath=ancestor::*[.//button[@title="Delete equipment"]][1]'
  );

  await expect(equipmentCard).toBeVisible({ timeout: 20000 });
  await equipmentCard.locator('button[title="Delete equipment"]').click();
}

export async function clickCreatedAccountDeleteButton(
  accountRow: Locator
) {
  const deleteButton = accountRow.locator('button[aria-label="Delete account"]');

  await expect(deleteButton).toBeVisible({ timeout: 15000 });
  await expect(deleteButton).toBeEnabled({ timeout: 15000 });
  await deleteButton.click();
}

export function randomDigits(length: number): string {
  return Array.from(
    { length },
    () => Math.floor(Math.random() * 10)
  ).join('');
}
