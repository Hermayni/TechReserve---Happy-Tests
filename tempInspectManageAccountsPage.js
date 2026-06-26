const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  const pageText = await page.locator('body').innerText();
  console.log(pageText.slice(0, 4000));
  const buttons = await page.evaluate(() => Array.from(document.querySelectorAll('button')).map(b => ({ aria: b.getAttribute('aria-label'), title: b.getAttribute('title'), text: b.innerText.trim().slice(0, 80), disabled: b.disabled, className: b.className }))); 
  console.log(buttons.filter(x => /invite|account|manage|user/i.test(x.aria || x.title || x.text || '')));
  await browser.close();
})();