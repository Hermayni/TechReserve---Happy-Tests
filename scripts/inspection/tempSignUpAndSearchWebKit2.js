const { webkit } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await webkit.launch({ headless: false });
  const page = await browser.newPage();
  const testEmail = `prdelossantos+webkit${Date.now()}${randomNumberString()}@fit.edu.ph`;
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('link', { name: 'Sign up' }).click();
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
  console.log('URL after create account:', page.url());
  console.log('Page text snippet:', (await page.locator('body').innerText()).slice(0, 800));
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.locator('select').nth(1).selectOption('unverified');
  await page.waitForTimeout(2000);
  const rowsText = await page.locator('tbody tr').allInnerTexts();
  console.log('Rows text:', rowsText);
  const searchBox = page.locator('input[placeholder="Name, email, or ID number"]');
  console.log('search count', await searchBox.count());
  if (await searchBox.count() > 0) {
    await searchBox.fill(testEmail);
    await page.waitForTimeout(2000);
    const rowsText2 = await page.locator('tbody tr').allInnerTexts();
    console.log('Rows after search:', rowsText2);
  }
  await browser.close();
})();