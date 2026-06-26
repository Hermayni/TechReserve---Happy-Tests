const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.getByRole('button', { name: /^User\b/ }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  const rows = await page.$$eval('tbody tr', trs => trs.map(tr => ({ cells: Array.from(tr.querySelectorAll('td')).map(td => td.innerText.trim().replace(/\s+/g,' ')), btns: Array.from(tr.querySelectorAll('button')).map(btn => ({ aria: btn.getAttribute('aria-label'), title: btn.title, disabled: btn.disabled })) })));
  console.log(JSON.stringify(rows.slice(0,8), null, 2));
  await browser.close();
})();