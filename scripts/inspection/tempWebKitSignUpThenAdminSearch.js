const { webkit } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await webkit.launch({ headless: false });
  const page = await browser.newPage();
  const testEmail = `prdelossantos+webkit${Date.now()}${randomNumberString()}@fit.edu.ph`;
  console.log('signing up email', testEmail);
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
  await page.fill('#idNumber', `2025${randomNumberString()}`);
  await page.locator('select#department').selectOption({ label: 'Information Technology' });
  await page.fill('#fitEmailAddress', testEmail);
  await page.fill('#password', 'Paricce123');
  await page.fill('#confirmPassword', 'Paricce123');
  await page.locator('input#studentSupportingFile').setInputFiles('tests/fixtures/supporting-documents/[DONE]-DaTams-Appendix D Community Research.pdf');
  await page.check('input[type=checkbox]');
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.waitForTimeout(5000);
  console.log('after signup url', page.url());
  console.log('after signup body snippet', (await page.locator('body').innerText()).slice(0, 400));

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForTimeout(5000);
  console.log('admin url after login', page.url());
  const links = await page.locator('a, button').allInnerTexts();
  console.log('link/button texts sample', links.slice(0, 20));
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForTimeout(5000);
  console.log('requests hub url', page.url());
  const bodyText = await page.locator('body').innerText();
  console.log('requests hub body includes email', bodyText.includes(testEmail));
  await page.fill('input[placeholder="Name, email, or ID number"]', testEmail);
  await page.waitForTimeout(2000);
  const rows = await page.locator('tbody tr').count();
  console.log('rows after search', rows);
  for (let i = 0; i < rows; i++) {
    console.log('row', i, (await page.locator('tbody tr').nth(i).innerText()).replace(/\s+/g, ' '));
  }
  await browser.close();
})();