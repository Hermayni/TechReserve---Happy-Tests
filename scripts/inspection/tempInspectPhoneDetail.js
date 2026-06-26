const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  const settingsButton = page.getByRole('button', { name: 'Settings', exact: true });
  const accountSettingsLink = page.getByRole('link', { name: 'Account Settings', exact: true });
  await settingsButton.click();
  await accountSettingsLink.click();
  await page.waitForLoadState('networkidle');

  const phoneWrapper = await page.locator('label:text-matches("Phone Number", "i")').first();
  console.log('phone label count', await page.locator('label:text-matches("Phone Number", "i")').count());
  console.log('phone label outerHTML', await phoneWrapper.evaluate(el => el.outerHTML));
  const phoneInput = page.locator('#phoneNumber').first();
  console.log('phone input outerHTML', await phoneInput.evaluate(el => el.outerHTML));
  console.log('phone input value', await phoneInput.inputValue().catch(e => 'err:' + e.message));
  console.log('phone input text content', await phoneInput.textContent());
  const parent = await phoneInput.evaluateHandle(el => el.parentElement);
  console.log('parent outerHTML', await parent.evaluate(el => el.outerHTML));
  const grandparent = await phoneInput.evaluateHandle(el => el.parentElement?.parentElement);
  console.log('grandparent outerHTML', await grandparent.evaluate(el => el.outerHTML));

  const textPhone = await page.locator('text=/9[0-9]{9}/').allTextContents();
  console.log('text phone regex matches', textPhone.slice(0,20));

  await browser.close();
})();
