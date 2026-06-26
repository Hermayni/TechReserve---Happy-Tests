const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  const statusSelect = await page.locator('select').nth(1);
  await statusSelect.selectOption('unverified');
  await page.waitForTimeout(1500);

  const enabledButtons = await page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])');
  console.log('enabled button count', await enabledButtons.count());
  for (let i = 0; i < await enabledButtons.count(); i++) {
    const button = enabledButtons.nth(i);
    const html = await button.evaluate(el => el.outerHTML);
    const row = await button.evaluate(el => el.closest('tr')?.innerText.replace(/\s+/g, ' ').trim());
    console.log('button', i, { html, row });
  }

  if (await enabledButtons.count() > 0) {
    const button = enabledButtons.first();
    await button.scrollIntoViewIfNeeded();
    await button.click();
    await page.waitForTimeout(1500);
    const modals = await page.locator('div, section, form').filter({ hasText: /Invite|Email|Admin/i }).elementHandles();
    console.log('modal-like count', modals.length);
    for (let i = 0; i < modals.length; i++) {
      const html = await modals[i].evaluate(el => el.outerHTML.slice(0, 400));
      console.log('modal', i, html);
    }
    const inputs = await page.evaluate(() => Array.from(document.querySelectorAll('input, button')).map(el => ({ tag: el.tagName, type: el.type, ariaLabel: el.getAttribute('aria-label'), title: el.getAttribute('title'), placeholder: el.getAttribute('placeholder'), text: el.innerText.trim().slice(0, 120), disabled: el.disabled })));    
    console.log('inputs/buttons snapshot', inputs.filter(x => /invite|email|admin|send/i.test(x.ariaLabel || x.title || x.text || '')));
  }
  await browser.close();
})();