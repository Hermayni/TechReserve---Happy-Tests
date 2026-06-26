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

  const statusSelect = await page.locator('select').nth(1);
  console.log('status select count', await page.locator('select').count());
  console.log('status select html', await statusSelect.evaluate(el => el.outerHTML));
  await statusSelect.selectOption('unverified');
  await page.waitForTimeout(1000);
  const rows = await page.locator('tbody tr').count();
  console.log('rows after unverified filter', rows);
  const inviteButtons = await page.locator('button[aria-label="Send invite"], button[aria-label="Resend invite"]').count();
  const enabledInviteButtons = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count();
  console.log({ inviteButtons, enabledInviteButtons });
  for (let i = 0; i < Math.min(rows, 20); i++) {
    const row = page.locator('tbody tr').nth(i);
    const text = await row.innerText();
    console.log('row', i, 'text', text.replace(/\s+/g, ' '));
  }
  await browser.close();
})();