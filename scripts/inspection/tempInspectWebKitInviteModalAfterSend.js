const { webkit } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await webkit.launch({ headless: false });
  const page = await browser.newPage();
  const email = `prdelossantos+webkit-debug${Date.now()}${randomNumberString()}@fit.edu.ph`;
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
  await page.waitForLoadState('networkidle');
  console.log('signed up', email);
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  await page.locator('select').nth(1).selectOption('unverified');
  await page.waitForTimeout(2000);
  const rows = await page.locator('tbody tr').count();
  console.log('rows', rows);
  const buttonHandles = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').elementHandles();
  console.log('enabled buttons', buttonHandles.length);
  const btn = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').first();
  await btn.scrollIntoViewIfNeeded();
  const selectedRow = await btn.evaluateHandle(el => el.closest('tr'));
  console.log('row text', await selectedRow.evaluate(el => el.innerText.replace(/\s+/g, ' ')));
  await btn.click();
  await page.waitForTimeout(1000);
  const overlayCount = await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').count();
  console.log('overlay count after click', overlayCount);
  if (overlayCount > 0) {
    const visible = await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').first().isVisible();
    console.log('overlay visible after click', visible);
    console.log('overlay html', await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').first().evaluate(el => el.outerHTML.slice(0, 1200)));
  }
  const emailInputCount = await page.locator('input[type="email"]').count();
  console.log('email input count', emailInputCount);
  if (emailInputCount > 0) {
    await page.locator('input[type="email"]').fill('smmojica@fit.edu.ph');
    await page.waitForTimeout(500);
  }
  const sendBtn = page.locator('button:has-text("Send Invite")').first();
  console.log('send btn count', await sendBtn.count(), 'disabled', await sendBtn.isDisabled().catch(() => 'error'));
  await sendBtn.click();
  await page.waitForTimeout(2000);
  console.log('overlay count after send click', await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').count());
  console.log('overlay visible after send click', await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').isVisible().catch(() => false));
  console.log('body after send', (await page.locator('body').innerText()).slice(0, 400));
  await browser.close();
})();