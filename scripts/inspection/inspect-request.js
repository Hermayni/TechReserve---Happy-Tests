const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'New Reservation' }).click();
  const reservationSelect = page.locator('label:has-text("Reservation Type *") select, select[name="reservationType"], select#reservationType');
  console.log('reservation count', await reservationSelect.count());
  if (await reservationSelect.count() === 0) {
    console.log('No select found for reservation type');
  } else {
    const opts = await reservationSelect.first().evaluate(el => Array.from(el.options).map(o => ({ value: o.value, text: o.textContent.trim(), disabled: o.disabled })));
    console.log(JSON.stringify(opts, null, 2));
  }
  console.log('Looking for next buttons');
  const nextButtons = await page.locator('button:has-text("Next")').count();
  console.log('next buttons count', nextButtons);
  const articleText = await page.locator('article').allTextContents();
  console.log('articles:', articleText);
  await browser.close();
})();