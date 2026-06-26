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
  const allSend = await page.locator('button[aria-label="Send invite"]').count();
  const enabledSend = await page.locator('button[aria-label="Send invite"]:not([disabled])').count();
  const allResend = await page.locator('button[aria-label="Resend invite"]').count();
  const enabledResend = await page.locator('button[aria-label="Resend invite"]:not([disabled])').count();
  console.log({ allSend, enabledSend, allResend, enabledResend });
  await browser.close();
})();
