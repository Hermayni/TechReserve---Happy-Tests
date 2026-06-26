const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.getByRole('spinbutton', { name: 'No. of Participants *' }).fill('25');
  await page.getByRole('textbox', { name: 'Activity Start Date *' }).fill('2026-07-05');
  await page.getByLabel('Reservation Type *').selectOption('Venue');
  await page.getByRole('button', { name: 'Start Time Choose a start time' }).click();
  await page.getByRole('button', { name: '10' }).click();
  await page.getByRole('button', { name: 'AM', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('button', { name: 'End Time Choose an end time' }).click();
  await page.getByRole('button', { name: '12' }).click();
  await page.getByRole('button', { name: 'PM', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('textbox', { name: 'Activity Name / Title *' }).fill('Inspect Reservation');
  await page.getByLabel('Purpose *').selectOption({ label: 'Seminar' });
  await page.getByRole('button', { name: 'Next: Select Venue / Equipment' }).click();
  await page.getByRole('button', { name: 'Select' }).nth(0).click();
  await page.getByRole('button', { name: 'Next: Additional Information' }).click();
  await page.waitForTimeout(3000);
  const buttons = page.locator('button');
  console.log('button count', await buttons.count());
  for (let i = 0; i < await buttons.count(); i++) {
    const btn = buttons.nth(i);
    console.log(i, await btn.evaluate(el => ({ text: el.textContent.trim(), outerHTML: el.outerHTML, visible: el.offsetParent !== null })));
  }
  const nextSupp = page.getByRole('button', { name: 'Next: Supporting Documents' });
  console.log('nextSupp count', await nextSupp.count());
  if (await nextSupp.count() > 0) {
    console.log('nextSupp visible', await nextSupp.isVisible());
    console.log('nextSupp enabled', await nextSupp.isEnabled());
    console.log('nextSupp box', await nextSupp.boundingBox());
  }
  await browser.close();
})();
