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

  const rows = await page.locator('tbody tr').elementHandles();
  console.log('row count', rows.length);
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const text = await row.evaluate(el => el.innerText.replace(/\s+/g, ' ').trim());
    const send = await row.$('button[aria-label="Send invite"]');
    const resend = await row.$('button[aria-label="Resend invite"]');
    const sendDisabled = send ? await send.evaluate(el => el.disabled) : null;
    const resendDisabled = resend ? await resend.evaluate(el => el.disabled) : null;
    const sendHtml = send ? await send.evaluate(el => el.outerHTML) : null;
    const resendHtml = resend ? await resend.evaluate(el => el.outerHTML) : null;
    console.log(i, { text, sendDisabled, resendDisabled, sendHtml, resendHtml });
  }
  await browser.close();
})();