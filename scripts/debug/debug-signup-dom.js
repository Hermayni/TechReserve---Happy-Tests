const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.click('text=Sign up');
  await page.waitForTimeout(2000);
  const inputs = await page.$$eval('input', els => els.map(e => ({
    name: e.getAttribute('name'),
    id: e.id,
    type: e.type,
    placeholder: e.getAttribute('placeholder'),
    ariaLabel: e.getAttribute('aria-label'),
    value: e.value,
    label: (() => {
      const id = e.id;
      if (!id) return null;
      const label = document.querySelector(`label[for="${id}"]`);
      return label ? label.innerText : null;
    })(),
  })));
  console.log(JSON.stringify(inputs, null, 2));
  console.log('html snippet:', (await page.content()).slice(0, 2000).replace(/\n/g, ' '));
  await browser.close();
})();
