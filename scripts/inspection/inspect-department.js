const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.waitForLoadState('networkidle');
  const dept = page.locator('label:has-text("Department")');
  console.log('department label count', await dept.count());
  if (await dept.count() === 0) {
    console.log('No department label found');
  } else {
    const parent = dept.first().locator('..');
    console.log('parent html:', await parent.evaluate(el => el.outerHTML));
  }
  const select = page.locator('select#department');
  console.log('select count', await select.count());
  if (await select.count() > 0) {
    console.log('select html:', await select.evaluate(el => el.outerHTML));
    const opts = await select.evaluate(el => Array.from(el.options).map(o => ({ value: o.value, text: o.text, disabled: o.disabled, hidden: o.hidden })));
    console.log(JSON.stringify(opts, null, 2));
  }
  const combo = page.locator('[role="combobox"], .custom-signup-select, input[aria-haspopup="listbox"]');
  console.log('combobox count', await combo.count());
  if (await combo.count() > 0) {
    console.log('/combobox html:', await combo.nth(0).evaluate(el => el.outerHTML));
  }
  await browser.close();
})();