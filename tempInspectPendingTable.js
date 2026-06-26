const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Pending Requests' }).click();
  await page.waitForLoadState('networkidle');
  console.log('tables', await page.locator('table').count());
  const rows = page.locator('tbody tr');
  console.log('tbody row count', await rows.count());
  for (let i = 0; i < await rows.count(); i++) {
    const row = rows.nth(i);
    console.log('row', i, 'text:', (await row.innerText()).replace(/\s+/g, ' '));
    console.log('outerHTML', await row.evaluate(el => el.outerHTML));
  }
  await browser.close();
})();
