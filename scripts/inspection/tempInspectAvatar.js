const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  const settingsButton = page.getByRole('button', { name: 'Settings', exact: true });
  const accountSettingsLink = page.getByRole('link', { name: 'Account Settings', exact: true });
  await settingsButton.click();
  await accountSettingsLink.click();
  await page.waitForLoadState('networkidle');

  const imgs = page.locator('img');
  console.log('img count', await imgs.count());
  for (let i = 0; i < await imgs.count(); i++) {
    const img = imgs.nth(i);
    console.log(i, {
      src: await img.getAttribute('src'),
      alt: await img.getAttribute('alt'),
      role: await img.getAttribute('role'),
      id: await img.getAttribute('id'),
      class: await img.getAttribute('class'),
      outerHTML: await img.evaluate(e => e.outerHTML)
    });
  }
  const profileButton = page.getByRole('button', { name: /^Profile Photo/ });
  console.log('profile button count', await profileButton.count());
  if (await profileButton.count() > 0) {
    const prof = profileButton.first();
    console.log('profile button outerHTML', await prof.evaluate(e => e.outerHTML));
    const nestedImg = prof.locator('img');
    console.log('nested img count', await nestedImg.count());
    for (let i = 0; i < await nestedImg.count(); i++) {
      const img = nestedImg.nth(i);
      console.log('nested img', i, {
        src: await img.getAttribute('src'),
        alt: await img.getAttribute('alt'),
        outerHTML: await img.evaluate(e => e.outerHTML)
      });
    }
  }
  await browser.close();
})();
