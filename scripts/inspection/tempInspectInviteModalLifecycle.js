const { chromium } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  const email = `prdelossantos+test${Date.now()}${randomNumberString()}@fit.edu.ph`;

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
  await page.fill('#idNumber', `2025${randomNumberString()}`);
  await page.locator('select#department').selectOption({ label: 'Information Technology' });
  await page.fill('#fitEmailAddress', email);
  await page.fill('#password', 'Paricce123');
  await page.fill('#confirmPassword', 'Paricce123');
  await page.locator('input#studentSupportingFile').setInputFiles('tests/fixtures/supporting-documents/[DONE]-DaTams-Appendix D Community Research.pdf');
  await page.check('input[type=checkbox]');
  await page.getByRole('button', { name: 'Create account' }).click();
  console.log('Signed up account', email);
  await page.waitForTimeout(2000);

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  await page.locator('select').nth(1).selectOption('unverified');
  await page.waitForTimeout(1500);

  const enabledButton = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').first();
  console.log('enabled button count', await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count());
  await enabledButton.scrollIntoViewIfNeeded();
  await enabledButton.click();
  await page.waitForTimeout(1000);
  const overlayHtmlBefore = await page.locator('.admin-wishlist-modal-overlay').first().innerHTML();
  console.log('overlay html before:', overlayHtmlBefore.slice(0, 1200));

  const emailInput = page.locator('.admin-wishlist-modal-overlay input[type="email"]');
  console.log('email input count', await emailInput.count());
  console.log('email placeholder', await emailInput.getAttribute('placeholder'));
  await emailInput.fill('smmojica@fit.edu.ph');
  await page.waitForTimeout(500);
  const sendBtn = page.locator('.admin-wishlist-modal-overlay button', { hasText: 'Send Invite' }).first();
  console.log('send button count', await sendBtn.count());
  console.log('send button disabled', await sendBtn.isDisabled());
  await sendBtn.click();
  await page.waitForTimeout(2000);
  const sendBtnDisabledAfter = await sendBtn.isDisabled().catch(() => false);
  console.log('after click send button disabled', sendBtnDisabledAfter);
  console.log('overlay visible?', await page.locator('.admin-wishlist-modal-overlay').isVisible().catch(() => false));
  const overlayHtmlAfter = await page.locator('.admin-wishlist-modal-overlay').first().innerHTML().catch(() => 'not found');
  console.log('overlay html after:', overlayHtmlAfter.slice(0, 1200));
  await browser.close();
})();