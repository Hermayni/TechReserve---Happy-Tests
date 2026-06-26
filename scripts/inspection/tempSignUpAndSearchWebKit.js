const { webkit } = require('@playwright/test');
function randomNumberString() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
(async () => {
  const browser = await webkit.launch({ headless: false });
  const page = await browser.newPage();
  const email = `prdelossantos+test${Date.now()}${randomNumberString()}@fit.edu.ph`;
  console.log('new test email', email);
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.click('text=Sign up');
  await page.fill('input[name="firstName"]', 'Test').catch(() => {});
  await page.fill('input[name="lastName"]', 'User').catch(() => {});
  await page.fill('#idNumber', `2025${randomNumberString()}`);
  await page.selectOption('select#department', { label: 'Information Technology' });
  await page.fill('#fitEmailAddress', email);
  await page.fill('#password', 'Paricce123');
  await page.fill('#confirmPassword', 'Paricce123');
  await page.setInputFiles('input#studentSupportingFile', 'tests/fixtures/supporting-documents/[DONE]-DaTams-Appendix D Community Research.pdf');
  await page.check('input[type=checkbox]');
  await page.click('button:has-text("Create account")');
  await page.waitForTimeout(5000);
  const successText = await page.locator('text=Account created, Welcome, Thank you').count();
  console.log('success text count', successText);
  console.log('page url after sign-up', page.url());
  const bodyText = await page.locator('body').innerText();
  console.log('body snippet', bodyText.slice(0, 600));
  
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.fill('input[name="email"]', 'smmojica@fit.edu.ph').catch(() => {});
  await page.fill('input[type="password"]', 'Mojica17!');
  await page.click('button:has-text("Sign in")');
  await page.waitForTimeout(5000);
  await page.click('text=Requests Hub');
  await page.waitForTimeout(5000);
  const pageText = await page.locator('body').innerText();
  console.log('admin view text includes new email', pageText.includes(email));
  const rows = await page.locator('tbody tr').count();
  console.log('row count after admin opens Requests Hub', rows);
  const searchBox = page.locator('input[placeholder="Name, email, or ID number"]');
  if (await searchBox.count()) {
    await searchBox.fill(email);
    await page.waitForTimeout(2000);
    const filteredRows = await page.locator('tbody tr').count();
    console.log('filtered rows by email', filteredRows);
    const filteredText = await page.locator('tbody tr').innerText();
    console.log('filtered row text', filteredText);
  }
  await browser.close();
})();