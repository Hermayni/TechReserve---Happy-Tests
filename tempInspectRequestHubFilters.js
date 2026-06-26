const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: 'Requests Hub' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  const selects = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('select')).map(select => ({
      name: select.name,
      id: select.id,
      value: select.value,
      options: Array.from(select.options).map(o => ({ value: o.value, text: o.textContent.trim(), selected: o.selected }))
    }));
  });
  console.log('selects', JSON.stringify(selects, null, 2));

  const buttons = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button')).slice(0, 60).map(button => ({
      type: button.type,
      ariaLabel: button.getAttribute('aria-label'),
      title: button.getAttribute('title'),
      text: button.innerText.trim().slice(0, 50),
      disabled: button.disabled,
      classes: button.className,
      outerHTML: button.outerHTML.slice(0, 300)
    }));
  });
  console.log('buttons', buttons.length);
  console.log(buttons.slice(0, 40));
  await browser.close();
})();