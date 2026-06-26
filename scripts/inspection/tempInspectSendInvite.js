const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  const buttons = await page.locator('button').elementHandles();
  for (let i = 0; i < buttons.length; i++) {
    const label = await buttons[i].getAttribute('aria-label');
    const text = await buttons[i].innerText();
    if (label || text) {
      console.log(i, JSON.stringify({ label, text }));
    }
  }
  await browser.close();
})();
