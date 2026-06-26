const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: 'Account Settings', exact: true }).click();
  await page.waitForLoadState('networkidle');
  const imgs = page.locator('img[alt="Profile photo"]');
  console.log('profile photo img count', await imgs.count());
  for (let i = 0; i < await imgs.count(); i++) {
    const img = imgs.nth(i);
    console.log('--- image', i);
    console.log('src', await img.getAttribute('src'));
    console.log('outerHTML', await img.evaluate(e => e.outerHTML));
    console.log('closest role', await img.evaluate(e => {
      let parent = e.parentElement;
      while (parent) {
        if (parent.getAttribute('role')) return parent.getAttribute('role');
        parent = parent.parentElement;
      }
      return null;
    }));
    console.log('closest text', await img.evaluate(e => {
      let parent = e.parentElement;
      while (parent) {
        const text = parent.innerText || parent.textContent;
        if (text && text.trim().length > 0) return text.trim().slice(0, 200);
        parent = parent.parentElement;
      }
      return null;
    }));
  }
  // Inspect the file input around profile photo
  const profileInput = page.locator('input[type=file]#profilePhoto');
  console.log('profile input count', await profileInput.count());
  if (await profileInput.count()) {
    console.log('input outerHTML', await profileInput.first().evaluate(e => e.outerHTML));
    const siblingImgs = await profileInput.first().locator('xpath=following-sibling::img').count();
    console.log('following sibling img count', siblingImgs);
  }
  await browser.close();
})();
