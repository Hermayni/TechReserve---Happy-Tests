const { chromium, firefox, webkit } = require('@playwright/test');
const adminEmail = 'smmojica@fit.edu.ph';
const adminPassword = 'Mojica17!';
const browsers = [
  { name: 'chromium', impl: chromium },
  { name: 'firefox', impl: firefox },
  { name: 'webkit', impl: webkit },
];
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  for (const browserDef of browsers) {
    const browser = await browserDef.impl.launch();
    const page = await browser.newPage();
    const testEmail = `prdelossantos+${browserDef.name}${Date.now()}${randomNumberString()}@fit.edu.ph`;
    console.log(`\n--- ${browserDef.name} signup ${testEmail} ---`);
    await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
    await page.getByRole('link', { name: 'Sign up' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
    await page.fill('#idNumber', `2025${randomNumberString()}`);
    await page.locator('select#department').selectOption({ label: 'Information Technology' });
    await page.fill('#fitEmailAddress', testEmail);
    await page.fill('#password', 'Paricce123');
    await page.fill('#confirmPassword', 'Paricce123');
    await page.locator('input#studentSupportingFile').setInputFiles('tests/fixtures/supporting-documents/[DONE]-DaTams-Appendix D Community Research.pdf');
    await page.check('input[type=checkbox]');
    await page.getByRole('button', { name: 'Create account' }).click();
    await page.waitForLoadState('networkidle');
    console.log('after signup url', page.url());
    console.log('after signup body has sign in?', (await page.locator('body').innerText()).includes('Sign in'));
    await page.context().clearCookies();
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
    await page.getByRole('textbox', { name: 'Email address' }).fill(adminEmail);
    await page.getByRole('textbox', { name: 'Password Show password' }).fill(adminPassword);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('link', { name: 'Requests Hub' }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    const statusSelect = page.locator('select').nth(1);
    console.log('status select outerHTML', await statusSelect.evaluate(el => el.outerHTML));
    await statusSelect.selectOption('unverified');
    await page.waitForTimeout(2000);
    const rows = await page.locator('tbody tr');
    console.log('rows after unverified', await rows.count());
    for (let i = 0; i < await rows.count(); i++) {
      console.log('row', i, await rows.nth(i).innerText().then(t => t.replace(/\s+/g, ' ')));
    }
    const inviteButtonCount = await page.locator('button[aria-label="Send invite"], button[aria-label="Resend invite"]').count();
    const enabledInviteButtons = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count();
    console.log('invite counts', { inviteButtonCount, enabledInviteButtons });
    await browser.close();
  }
})();