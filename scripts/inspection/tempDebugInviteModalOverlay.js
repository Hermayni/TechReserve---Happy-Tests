const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  await page.locator('select').nth(1).selectOption('unverified');
  await page.waitForTimeout(2000);
  const button = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').first();
  console.log('button count', await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count());
  await button.click();
  await page.waitForSelector('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal', { state: 'visible', timeout: 10000 });
  const overlays = await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').elementHandles();
  for (const [i, handle] of overlays.entries()) {
    console.log('overlay', i, await handle.evaluate(el => el.outerHTML.slice(0, 300)));
  }
  const emailInput = page.locator('input[type="email"]');
  console.log('email input count', await emailInput.count());
  await emailInput.fill('smmojica@fit.edu.ph');
  await page.waitForTimeout(1000);
  const sendBtn = page.locator('button:has-text("Send Invite")').first();
  console.log('sendBtn count', await sendBtn.count(), 'disabled', await sendBtn.isDisabled());
  await sendBtn.click();
  const overlayHidden = await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').waitFor({ state: 'hidden', timeout: 20000 }).then(() => true).catch(() => false);
  console.log('overlay hidden?', overlayHidden);
  await page.waitForTimeout(1000);
  console.log('body text after send', (await page.locator('body').innerText()).slice(0, 400));
  await browser.close();
})();