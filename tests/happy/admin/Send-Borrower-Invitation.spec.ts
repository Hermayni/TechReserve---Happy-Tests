import { test, expect } from '@playwright/test';
import { generateSignUpData, SUPPORTING_FILE_PATH } from '../borrower/signup-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Send invitation to random pending users until none remain', async ({ page }) => {
  const testUser = generateSignUpData();

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill(testUser.firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(testUser.lastName);
  await page.fill('#idNumber', testUser.idNumber);
  await page.locator('select#department').selectOption({ label: testUser.department });
  await page.fill('#fitEmailAddress', testUser.email);
  await page.fill('#password', testUser.password);
  await page.fill('#confirmPassword', testUser.password);
  await page.locator('input#studentSupportingFile').setInputFiles(SUPPORTING_FILE_PATH);
  await page.check('input[type=checkbox]');
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.locator('text=/Account created|Welcome|Thank you/i')).toBeVisible({ timeout: 20000 });

  await page.context().clearCookies();
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');

  const statusSelect = page.locator('select').nth(1);
  await expect(statusSelect).toBeVisible({ timeout: 15000 });
  await statusSelect.selectOption('unverified');

  const pendingRows = page.locator('tbody tr', { hasNotText: 'No request accounts match the current filters.' });
  await expect(pendingRows.first()).toBeVisible({ timeout: 20000 });

  const inviteButtons = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])');
  await expect(inviteButtons.first()).toBeVisible({ timeout: 20000 });

  let remainingInvites = await inviteButtons.count();
  expect(remainingInvites).toBeGreaterThan(0);

  const waitForInviteModalClosed = async () => {
    try {
      await page.waitForSelector('.admin-wishlist-modal-overlay', { state: 'detached', timeout: 20000 });
      return;
    } catch {
      await page.waitForSelector('.admin-wishlist-modal-overlay', { state: 'hidden', timeout: 20000 });
    }
  };

  let attempt = 0;
  while (remainingInvites > 0 && attempt < 50) {
    attempt += 1;
    const buttons = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])');
    remainingInvites = await buttons.count();
    console.log(`Remaining pending invite buttons: ${remainingInvites}`);
    if (remainingInvites === 0) break;

    const randomIndex = Math.floor(Math.random() * remainingInvites);
    const selectedInviteButton = buttons.nth(randomIndex);
    const selectedUserRow = selectedInviteButton.locator('xpath=ancestor::tr').first();
    const selectedUserDetails = (await selectedUserRow.innerText()).replace(/\s+/g, ' ');
    console.log(`Clicking invite on random pending user: ${selectedUserDetails}`);

    await selectedInviteButton.scrollIntoViewIfNeeded();
    await expect(selectedInviteButton).toBeEnabled({ timeout: 10000 });
    await selectedInviteButton.click();

    const inviteModal = page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal');
    await inviteModal.first().waitFor({ state: 'visible', timeout: 15000 });

    const modalEmailInput = inviteModal.locator('input[type="email"]');
    await expect(modalEmailInput.first()).toBeVisible({ timeout: 15000 });
    await modalEmailInput.first().fill('smmojica@fit.edu.ph');

    const sendInviteModalButton = inviteModal.locator('button:has-text("Send Invite"):not([disabled])');
    await expect(sendInviteModalButton.first()).toBeEnabled({ timeout: 15000 });
    await sendInviteModalButton.first().click();

    await page.waitForFunction(() => !document.querySelector('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal'), null, { timeout: 20000 });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    remainingInvites = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count();
  }

  expect(remainingInvites).toBe(0);
  console.log('All pending invite actions completed.');
});
