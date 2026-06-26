import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});


test('sad create staff - missing work ID blocks account creation', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.getByRole('button', { name: /^Employee\b/ }).click();
  await page.getByRole('button', { name: 'Add Account', exact: true }).click();

  await page.getByRole('textbox', { name: 'Last Name' }).fill('Sad');
  await page.getByRole('textbox', { name: 'First Name' }).fill('Tester');
  await page.getByRole('textbox', { name: 'Phone' }).fill('09123456789');

  await expect(
    page.getByRole('button', { name: 'Create Account', exact: true })
  ).toBeDisabled();
});

test('sad update staff - invalid phone number is not saved', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.getByRole('button', { name: /^Employee\b/ }).click();

  const editButtons = page.locator(
    '.manage-accounts-icon-button.manage-accounts-icon-button--edit'
  );

  await expect(editButtons.first()).toBeVisible({ timeout: 15000 });
  await editButtons.first().click();

  const phoneInput = page.getByRole('textbox', { name: 'Phone Number:' });
  const originalPhone = await phoneInput.inputValue();

  await phoneInput.fill('not-a-phone');

  const saveChangesButton = page.getByRole('button', {
    name: 'Save Changes',
    exact: true
  });

  if (await saveChangesButton.isEnabled()) {
    await saveChangesButton.click();
    await expect(page.locator('text=/updated|saved/i')).not.toBeVisible({
      timeout: 1500
    });
  } else {
    await expect(saveChangesButton).toBeDisabled();
  }

  await phoneInput.fill(originalPhone);
});

test('sad create admin - wrong security confirmation blocks creation', async ({ page }) => {
  const unique = Date.now().toString().slice(-6);

  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('button', { name: 'Add Account' }).click();

  await page.getByRole('textbox', { name: 'ID Number' }).fill(`2010${unique}`);
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Negative');
  await page.getByRole('textbox', { name: 'First Name' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Admin Email' })
    .fill(`negative.admin.${unique}@feutech.edu.ph`);
  await page.getByRole('textbox', { name: 'Security Confirmation' })
    .fill('wrong-admin@fit.edu.ph');

  await page.getByRole('button', { name: 'Create Admin' }).click();

  await expect(
    page.getByRole('textbox', { name: 'Security Confirmation' })
  ).toBeVisible();
});
