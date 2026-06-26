const { webkit, firefox } = require('@playwright/test');
const browsers = [{ name: 'webkit', impl: webkit }, { name: 'firefox', impl: firefox }];
(async () => {
  for (const browserInfo of browsers) {
    const browser = await browserInfo.impl.launch();
    const page = await browser.newPage();
    await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
    await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
    await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.getByRole('link', { name: 'Requests Hub' }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    await page.locator('select').nth(1).selectOption('unverified');
    await page.waitForTimeout(1500);
    const rows = await page.locator('tbody tr').elementHandles();
    console.log('browser', browserInfo.name, 'rows', rows.length);
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const text = await row.evaluate(el => el.innerText.replace(/\s+/g, ' ').trim());
      const html = await row.evaluate(el => el.outerHTML);
      console.log('row', i, text);
      console.log(html);
    }
    const buttons = await page.locator('button').elementHandles();
    console.log('browser', browserInfo.name, 'all buttons', buttons.length);
    for (let i = 0; i < buttons.length; i++) {
      const btn = buttons[i];
      const aria = await btn.getAttribute('aria-label');
      const title = await btn.getAttribute('title');
      const text = await btn.evaluate(el => el.innerText.trim());
      const disabled = await btn.evaluate(el => el.disabled);
      if (aria || title || /Invite|invite|View|view/i.test(text)) {
        console.log('button', i, { aria, title, text, disabled, outerHTML: await btn.evaluate(el => el.outerHTML.slice(0, 300)) });
      }
    }
    await browser.close();
  }
})();