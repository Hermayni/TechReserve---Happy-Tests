const { chromium } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await chromium.launch();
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
  await page.waitForTimeout(2000);

  const statusSelect = await page.locator('select').nth(1);
  console.log('Status select html:', await statusSelect.evaluate(el => el.outerHTML));
  await statusSelect.selectOption('unverified');
  await page.waitForTimeout(1000);
  const rows = await page.locator('tbody tr').count();
  console.log('Rows under unverified filter:', rows);
  const inviteButtons = await page.locator('button[aria-label="Send invite"], button[aria-label="Resend invite"]').count();
  const enabledInviteButtons = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count();
  console.log({ inviteButtons, enabledInviteButtons });
  for (let i = 0; i < Math.min(5, rows); i++) {
    const row = page.locator('tbody tr').nth(i);
    const text = await row.innerText();
    console.log(i, text.replace(/\s+/g, ' '));
  }
  await browser.close();
})();