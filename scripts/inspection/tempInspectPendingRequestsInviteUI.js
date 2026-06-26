const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Pending Requests' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  const inviteButtons = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button')).map(button => ({
      text: button.innerText.trim(),
      ariaLabel: button.getAttribute('aria-label'),
      title: button.getAttribute('title'),
      disabled: button.disabled,
      outerHTML: button.outerHTML.slice(0, 300)
    }));
  });
  const inviteMatches = inviteButtons.filter(b => /invite/i.test(b.ariaLabel || '') || /invite/i.test(b.title || '') || /invite/i.test(b.text || ''));
  console.log('inviteMatches count', inviteMatches.length);
  console.log(inviteMatches);
  const enabledCount = inviteMatches.filter(b => !b.disabled).length;
  console.log('enabled invite count', enabledCount);
  const rows = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('tbody tr')).slice(0, 20).map(tr => tr.innerText.replace(/\s+/g, ' ').trim());
  });
  console.log('rows', rows.length);
  console.log(rows.slice(0, 10));
  await browser.close();
})();