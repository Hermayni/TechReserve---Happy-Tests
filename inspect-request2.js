const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/dashboard**', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.waitForTimeout(2000);
  const labels = await page.locator('label').allTextContents();
  console.log('labels', labels);
  const selects = await page.locator('select').allTextContents();
  console.log('select texts', selects);
  const selectHandles = await page.locator('select').elementHandles();
  for (let i = 0; i < selectHandles.length; i++) {
    const optText = await selectHandles[i].evaluate(el => Array.from(el.options).map(o => ({value: o.value, text: o.textContent.trim(), disabled: o.disabled}))); 
    console.log('select', i, JSON.stringify(optText, null, 2));
  }
  const buttons = await page.locator('button').allTextContents();
  console.log('buttons', buttons);
  const roleButtons = await page.locator('role=button').allTextContents();
  console.log('role buttons', roleButtons);
  await browser.close();
})();