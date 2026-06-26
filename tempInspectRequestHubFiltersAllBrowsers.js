const { chromium, firefox, webkit } = require('@playwright/test');
const adminEmail = 'smmojica@fit.edu.ph';
const adminPassword = 'Mojica17!';
const browsers = [
  { name: 'chromium', impl: chromium },
  { name: 'firefox', impl: firefox },
  { name: 'webkit', impl: webkit },
];
(async () => {
  for (const browserDef of browsers) {
    const browser = await browserDef.impl.launch();
    const page = await browser.newPage();
    console.log('\n---', browserDef.name, '---');
    await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
    await page.getByRole('textbox', { name: 'Email address' }).fill(adminEmail);
    await page.getByRole('textbox', { name: 'Password Show password' }).fill(adminPassword);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.getByRole('link', { name: 'Requests Hub' }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const allSelects = await page.locator('select').count();
    console.log('select count', allSelects);
    for (let i = 0; i < allSelects; i++) {
      const sel = page.locator('select').nth(i);
      console.log('select', i, await sel.evaluate(el => el.id + ' / ' + el.name + ' / ' + el.outerHTML.slice(0, 200)));
      const options = await sel.locator('option').allTextContents();
      console.log('options', options);
    }

    const statusSelect = page.locator('select').nth(1);
    console.log('status select outerHTML', await statusSelect.evaluate(el => el.outerHTML));
    await statusSelect.selectOption('unverified');
    await page.waitForTimeout(2000);

    const rows = await page.locator('tbody tr').count();
    console.log('rows after unverified filter', rows);
    const buttons = await page.locator('button[aria-label="Send invite"], button[aria-label="Resend invite"]').count();
    const enabledButtons = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count();
    console.log({ buttons, enabledButtons });

    for (let i = 0; i < Math.min(rows, 10); i++) {
      const row = page.locator('tbody tr').nth(i);
      console.log('row', i, await row.innerText().then(txt => txt.replace(/\s+/g, ' ')));
      const rowBtns = await row.locator('button[aria-label="Send invite"], button[aria-label="Resend invite"]').count();
      const rowEnabled = await row.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').count();
      console.log(' row buttons', rowBtns, 'row enabled', rowEnabled);
    }

    await browser.close();
  }
})();