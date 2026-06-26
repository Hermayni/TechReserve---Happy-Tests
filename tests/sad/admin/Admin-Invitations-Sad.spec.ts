import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sad send invitation - wrong confirmation email keeps invite modal open', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');

  const statusSelect = page.locator('select').nth(1);

  await expect(statusSelect).toBeVisible({ timeout: 15000 });
  await statusSelect.selectOption('unverified');

  const inviteButton = page.locator(
    'tbody tr button[aria-label="Send invite"]:not([disabled]), tbody tr button[aria-label="Resend invite"]:not([disabled])'
  ).first();

  test.skip(
    (await inviteButton.count()) === 0,
    'No pending invite button is available for the invitation sad test.'
  );

  await inviteButton.click();

  const inviteModal = page.locator(
    '.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal'
  );

  await expect(inviteModal.first()).toBeVisible({ timeout: 15000 });

  await inviteModal.locator('input[type="email"]').first()
    .fill('wrong-admin@fit.edu.ph');
  await inviteModal.locator('button:has-text("Send Invite"):not([disabled])')
    .first()
    .click();

  await expect(inviteModal.first()).toBeVisible();
});
