const { webkit } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await webkit.launch({ headless: false });
  const page = await browser.newPage();
  const email = `prdelossantos+webkit${Date.now()}${randomNumberString()}@fit.edu.ph`;
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.waitForTimeout(2000);
  console.log('signup url', page.url());
  console.log('page title', await page.title());
  const inputs = await page.evaluate(() => Array.from(document.querySelectorAll('input, select, textarea, button, label')).map(el => ({
    tag: el.tagName,
    type: el.type || null,
    name: el.name || null,
    id: el.id || null,
    placeholder: el.placeholder || null,
    ariaLabel: el.getAttribute('aria-label'),
    title: el.title || null,
    text: el.innerText.trim().slice(0,100),
    disabled: el.disabled || false,
    checked: el.checked === undefined ? null : el.checked
  })));
  console.log(JSON.stringify(inputs, null, 2));
  const formText = await page.locator('form').innerText().catch(() => 'no form');
  console.log('form text snippet', formText.slice(0, 500));
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
  await page.fill('#idNumber', `2025${randomNumberString()}`);
  const dept = page.locator('select#department');
  console.log('dept count', await dept.count());
  if (await dept.count()) {
    console.log('dept outerHTML', await dept.first().evaluate(el => el.outerHTML));
    await dept.selectOption({ label: 'Information Technology' });
  }
  await page.fill('#fitEmailAddress', email);
  await page.fill('#password', 'Paricce123');
  await page.fill('#confirmPassword', 'Paricce123');
  const fileInput = page.locator('input#studentSupportingFile');
  console.log('file input count', await fileInput.count());
  if (await fileInput.count()) {
    console.log('file input outerHTML', await fileInput.evaluate(el => el.outerHTML));
    await fileInput.setInputFiles('tests/fixtures/supporting-documents/[DONE]-DaTams-Appendix D Community Research.pdf');
  }
  const checkbox = page.locator('input[type=checkbox]');
  console.log('checkbox count', await checkbox.count());
  if (await checkbox.count()) {
    await checkbox.check();
    console.log('checkbox checked', await checkbox.isChecked());
  }
  const createButton = page.locator('button', { hasText: 'Create account' });
  console.log('create button count', await createButton.count());
  if (await createButton.count()) {
    await createButton.click();
  }
  await page.waitForTimeout(5000);
  console.log('after click url', page.url());
  console.log('body text snippet', (await page.locator('body').innerText()).slice(0, 400));
  const errors = await page.evaluate(() => Array.from(document.querySelectorAll('.error, .validation, .text-danger, .input-error, span')).filter(el => /required|invalid|error/i.test(el.innerText)).map(el => el.innerText.trim()).slice(0, 20));
  console.log('possible errors', errors);
  await browser.close();
})();