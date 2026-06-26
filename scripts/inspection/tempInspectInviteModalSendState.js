const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  const statusSelect = page.locator('select').nth(1);
  await statusSelect.selectOption('unverified');
  await page.waitForTimeout(1500);
  const enabledButtons = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])');
  console.log('enabled buttons count', await enabledButtons.count());
  if (await enabledButtons.count() === 0) {
    console.log('no enabled invite buttons');
    await browser.close();
    return;
  }
  const firstButton = enabledButtons.first();
  await firstButton.click();
  const overlay = page.locator('.admin-wishlist-modal-overlay');
  await overlay.waitFor({ state: 'visible', timeout: 10000 });
  console.log('overlay visible after click');
  const modalButton = page.locator('button', { hasText: 'Send Invite' }).first();
  console.log('modal sendInvite exists', await modalButton.count());
  console.log('modal sendInvite disabled before fill', await modalButton.isDisabled());
  const input = page.locator('input[type="email"]');
  console.log('email input count', await input.count());
  console.log('input placeholder', await input.getAttribute('placeholder'));
  await input.fill('smmojica@fit.edu.ph');
  await page.waitForTimeout(500);
  console.log('modal sendInvite disabled after fill', await modalButton.isDisabled());
  if (!(await modalButton.isDisabled())) {
    await modalButton.click();
    await page.waitForTimeout(2000);
    console.log('clicked send invite; overlay hidden', await overlay.isHidden());
  }
  const overlayStillVisible = await overlay.isVisible().catch(() => false);
  console.log('overlay visible after action?', overlayStillVisible);
  await browser.close();
})();