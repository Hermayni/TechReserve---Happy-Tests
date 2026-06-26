const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.click('text=Sign up');
  await page.waitForTimeout(3000);
  const selects = await page.$$eval('select', els => els.map(e => ({ id: e.id, name: e.name, label: (() => { const id = e.id; if (!id) return null; const label = document.querySelector(`label[for="${id}"]`); return label ? label.innerText : null; })(), options: Array.from(e.options).map(o => ({ value: o.value, label: o.label, text: o.text })) })));
  console.log(JSON.stringify(selects, null, 2));
  const labels = await page.$$eval('label', els => els.map(e => ({ for: e.htmlFor, text: e.innerText.trim() })));
  console.log('labels', JSON.stringify(labels, null, 2));
  await browser.close();
})();
