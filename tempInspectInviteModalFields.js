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
  await statusSelect.selectOption('unverified');
  await page.waitForTimeout(1500);
  const enabledButton = page.locator('button[aria-label="Send invite"]:not([disabled]), button[aria-label="Resend invite"]:not([disabled])').first();
  if (await enabledButton.count() === 0) {
    console.log('No enabled button found');
    await browser.close();
    return;
  }
  await enabledButton.click();
  await page.waitForTimeout(1500);
  const modal = await page.locator('.admin-wishlist-modal-overlay, .admin-wishlist-approval-modal').first();
  console.log('modal visible', await modal.isVisible());
  const elements = await page.evaluate(() => {
    const modal = document.querySelector('.admin-wishlist-modal-overlay') || document.querySelector('.admin-wishlist-approval-modal');
    if (!modal) return { found: false };
    const inputs = Array.from(modal.querySelectorAll('input, textarea, select, button')).map(el => ({
      tag: el.tagName,
      type: el.type || null,
      ariaLabel: el.getAttribute('aria-label'),
      title: el.getAttribute('title'),
      placeholder: el.getAttribute('placeholder'),
      name: el.getAttribute('name'),
      value: el.value,
      text: el.innerText.trim().slice(0, 100),
      disabled: el.disabled
    }));
    return { found: true, inputs };
  });
  console.log(JSON.stringify(elements, null, 2));
  await browser.close();
})();