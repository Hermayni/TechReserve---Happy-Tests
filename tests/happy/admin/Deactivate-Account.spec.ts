import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Deactivate the latest user row in Manage Accounts', async ({ page }) => {
  // Log in as admin
  await page.goto('https://techreserve.farahkenawy.codes/');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');

  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');

  await page.getByRole('button', { name: 'Sign in' }).click();

  // Open Manage Accounts
  await page.getByRole('link', { name: 'Manage Accounts' }).click();

  // Open User tab
  await page.getByRole('button', { name: /^User/ }).click();

  // Wait for the table rows to appear and select the first active row with a usable Deactivate button.
  const targetUserRow = page.locator('tbody tr').filter({
    has: page.locator('button[aria-label="Deactivate account"]:not([disabled])')
  }).first();

  await expect(targetUserRow).toBeVisible({ timeout: 20000 });

  const workId = await targetUserRow.locator('td').nth(1).innerText();
  const userName = await targetUserRow.locator('td').nth(2).innerText();
  const statusText = await targetUserRow.locator('td').nth(4).innerText();
  console.log(`Selected latest deactivatable user row: ${workId} ${userName} ${statusText}`);

  await expect(targetUserRow).toContainText(/Active|Verified/i, { timeout: 15000 });

  const deactivateButton = targetUserRow.locator('button[aria-label="Deactivate account"]');
  await expect(deactivateButton).toBeVisible({ timeout: 15000 });
  await expect(deactivateButton).toBeEnabled({ timeout: 15000 });

  await deactivateButton.click();

  // Enter admin email for security confirmation.
  const securityConfirmation = page.getByRole('textbox', {
    name: 'Type your admin email'
  });

  await expect(securityConfirmation).toBeVisible({ timeout: 15000 });
  await securityConfirmation.fill('smmojica@fit.edu.ph');

  const confirmDeactivateButton = page.getByRole('button', {
    name: 'Deactivate Account',
    exact: true
  });

  await expect(confirmDeactivateButton).toBeEnabled({ timeout: 15000 });
  await confirmDeactivateButton.click();

  const updatedRow = page.locator('tbody tr', {
    hasText: workId
  }).filter({
    hasText: userName
  }).first();

  await expect(updatedRow).toBeVisible({ timeout: 20000 });
  await expect(updatedRow).toContainText(/Disabled|Deactivated/i, {
    timeout: 20000
  });

  console.log(`Successfully deactivated latest row user: ${workId} ${userName}`);
});