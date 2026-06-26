import { test, expect } from '@playwright/test';
import { generateSignUpData, SUPPORTING_FILE_PATH } from '../borrower/signup-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Send invitation only to the newly created pending user', async ({ page }) => {
  const testUser = generateSignUpData();

  // Create a new borrower account
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');

  await page.getByRole('link', { name: 'Sign up' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill(testUser.firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(testUser.lastName);
  await page.fill('#idNumber', testUser.idNumber);

  await page.locator('select#department').selectOption({
    label: testUser.department
  });

  await page.fill('#fitEmailAddress', testUser.email);
  await page.fill('#password', testUser.password);
  await page.fill('#confirmPassword', testUser.password);

  await page.locator('input#studentSupportingFile').setInputFiles(SUPPORTING_FILE_PATH);
  await page.check('input[type=checkbox]');

  await page.getByRole('button', { name: 'Create account' }).click();

  await expect(
    page.locator('text=/Account created|Welcome|Thank you/i')
  ).toBeVisible({ timeout: 20000 });

  console.log(`New account created: ${testUser.email}`);

  // Clear borrower session before signing in as admin
  await page.context().clearCookies();

  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  // Log in as admin
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');

  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');

  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');

  await page.getByRole('button', { name: 'Sign in' }).click();

  // Open Requests Hub
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');

  // Filter the table to only Unverified/Pending accounts
  const statusSelect = page.locator('select').nth(1);

  await expect(statusSelect).toBeVisible({ timeout: 15000 });
  await statusSelect.selectOption('unverified');

  // Find only the row containing the newly created user's email
  const createdUserRow = page.locator('tbody tr', {
    hasText: testUser.email
  });

  await expect(createdUserRow).toBeVisible({ timeout: 20000 });

  const createdUserDetails = (await createdUserRow.innerText()).replace(/\s+/g, ' ');
  console.log(`Found newly created user: ${createdUserDetails}`);

  // Click Send Invite only inside the new user's row
  const inviteButton = createdUserRow.locator(
    'button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])'
  );

  await expect(inviteButton).toBeVisible({ timeout: 15000 });
  await expect(inviteButton).toBeEnabled({ timeout: 15000 });

  await inviteButton.click();

  // Wait for invitation confirmation modal
  const inviteModal = page.locator(
    '.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal'
  );

  await inviteModal.first().waitFor({
    state: 'visible',
    timeout: 15000
  });

  // Enter the admin security confirmation email
  const modalEmailInput = inviteModal.locator('input[type="email"]');

  await expect(modalEmailInput.first()).toBeVisible({ timeout: 15000 });

  await modalEmailInput.first().fill('smmojica@fit.edu.ph');

  // Send invitation
  const sendInviteButton = inviteModal.locator(
    'button:has-text("Send Invite"):not([disabled])'
  );

  await expect(sendInviteButton.first()).toBeEnabled({ timeout: 15000 });

  await sendInviteButton.first().click();

  // Confirm that the invitation modal closes
  await page.waitForFunction(
    () =>
      !document.querySelector(
        '.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal'
      ),
    null,
    { timeout: 20000 }
  );

  console.log(`Invitation successfully sent only to: ${testUser.email}`);
});
