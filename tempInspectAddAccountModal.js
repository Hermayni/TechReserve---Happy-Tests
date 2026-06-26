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
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'Add Account' }).click();
  await page.waitForTimeout(1000);
  const modalText = await page.locator('.admin-wishlist-modal, .modal, .modal-content, .admin-modal').innerText().catch(() => 'no modal found');
  console.log('MODAL TEXT:', modalText.slice(0, 500));
  const inputs = await page.evaluate(() => Array.from(document.querySelectorAll('input, textarea, select, button')).map(el => ({ tag: el.tagName, type: el.type || null, name: el.name || null, id: el.id || null, ariaLabel: el.getAttribute('aria-label'), title: el.getAttribute('title'), placeholder: el.getAttribute('placeholder'), text: el.innerText.trim().slice(0,100), disabled: el.disabled }))); 
  console.log(inputs.slice(0,50));
  await browser.close();
})();