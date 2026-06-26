const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Pending Requests' }).click();
  const firstView = page.locator('role=row', { has: page.getByRole('button', { name: 'View Request' }) }).first();
  await firstView.getByRole('button', { name: 'View Request' }).click();
  await page.waitForTimeout(1000);
  const closeButtons = page.locator('button', { hasText: 'Close' });
  console.log('close text buttons', await closeButtons.count());
  for (let i = 0; i < await closeButtons.count(); i++) {
    const el = closeButtons.nth(i);
    console.log(i, await el.evaluate(node => ({ outerHTML: node.outerHTML, role: node.getAttribute('role'), ariaLabel: node.getAttribute('aria-label'), text: node.textContent.trim() })));
  }
  const roleClose = page.getByRole('button', { name: 'Close' });
  console.log('roleClose count', await roleClose.count());
  for (let i = 0; i < await roleClose.count(); i++) {
    const el = roleClose.nth(i);
    console.log('roleClose', i, await el.evaluate(node => ({ outerHTML: node.outerHTML, ariaLabel: node.getAttribute('aria-label'), text: node.textContent.trim() })));
  }
  await browser.close();
})();
