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
  const rows = page.getByRole('row');
  console.log('row count', await rows.count());
  for (let i = 0; i < await rows.count(); i++) {
    const row = rows.nth(i);
    const text = await row.innerText();
    const viewButtons = row.getByRole('button', { name: 'View Request' });
    const approveButtons = row.getByRole('button', { name: 'Approve Request' });
    console.log('row', i, { text: text.replace(/\s+/g, ' '), viewCount: await viewButtons.count(), approveCount: await approveButtons.count() });
    if (await approveButtons.count() > 0) {
      console.log('approve row html', await row.evaluate(el => el.outerHTML));
    }
  }
  await browser.close();
})();
