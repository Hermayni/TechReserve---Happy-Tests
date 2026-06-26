import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sad approve request - wrong admin email keeps confirmation open', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Pending Requests' }).click();
  await page.waitForSelector('tbody tr', { timeout: 15000 });

  const firstPendingRow = page.locator('tbody tr').first();

  test.skip(
    (await firstPendingRow.count()) === 0,
    'No pending requests are available for the approval sad test.'
  );

  await firstPendingRow.getByLabel('Approve Request').click();
  await page.getByRole('textbox', { name: 'Admin Email This helps us' })
    .fill('wrong-admin@fit.edu.ph');
  await page.getByRole('button', { name: 'Confirm Approval' }).click();

  await expect(
    page.getByRole('textbox', { name: 'Admin Email This helps us' })
  ).toBeVisible();
});

test('sad deny request - missing remarks keeps denial form open', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Pending Requests' }).click();
  await page.waitForSelector('tbody tr', { timeout: 15000 });

  const firstPendingRow = page.locator('tbody tr').first();

  test.skip(
    (await firstPendingRow.count()) === 0,
    'No pending requests are available for the denial sad test.'
  );

  await firstPendingRow.getByLabel('Reject Request').click();
  await page.getByRole('textbox', { name: 'Admin Email' })
    .fill('smmojica@fit.edu.ph');
  await page.getByRole('button', { name: 'Deny Request' }).click();

  await expect(
    page.getByRole('textbox', { name: 'Remarks (Required) 0 /' })
  ).toBeVisible();
});
