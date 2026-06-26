const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForLoadState('networkidle');
  console.log('--- Links ---');
  const links = await page.locator('a, button').filter({ hasText: /Requests|Pending|Invite|Dashboard|Request/i }).all();
  for (let i = 0; i < links.length; i++) {
    const handle = links[i];
    const text = await handle.innerText();
    const role = await handle.evaluate(el => el.tagName.toLowerCase());
    const ariaLabel = await handle.getAttribute('aria-label');
    const title = await handle.getAttribute('title');
    console.log(i, { role, text: text.trim(), ariaLabel, title });
  }
  console.log('--- Invite Buttons ---');
  const buttons = await page.locator('button[aria-label*="invite" i], button[title*="invite" i], text=/Invite/i').elementHandles();
  for (let i = 0; i < buttons.length; i++) {
    const html = await buttons[i].evaluate(el => el.outerHTML);
    const disabled = await buttons[i].isDisabled();
    console.log(i, { disabled, html });
  }
  console.log('--- Table Rows ---');
  const rows = await page.locator('tbody tr').elementHandles();
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const row = rows[i];
    const text = await row.evaluate(el => el.innerText.replace(/\s+/g, ' ').trim());
    console.log(i, text);
  }
  await browser.close();
})();
