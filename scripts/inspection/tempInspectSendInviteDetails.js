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

  const buttons = await page.locator('button[aria-label="Send invite"], button[aria-label="Resend invite"]').elementHandles();
  console.log('count', buttons.length);
  for (let i = 0; i < buttons.length; i++) {
    const html = await buttons[i].evaluate(el => el.outerHTML);
    const disabled = await buttons[i].isDisabled();
    const row = await buttons[i].evaluate(el => {
      const tr = el.closest('tr');
      return tr ? tr.innerText.replace(/\s+/g, ' ') : null;
    });
    console.log(i, { disabled, row, html });
  }
  await browser.close();
})();
