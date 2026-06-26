const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });

  const page = await browser.newPage({
    viewport: {
      width: 1520,
      height: 800
    }
  });

  try {
    await page.goto('https://techreserve.farahkenawy.codes/');

    await page.getByRole('button', { name: 'Sign in' }).click();

    await page.getByRole('textbox', {
      name: 'Email address'
    }).fill('smmojica@fit.edu.ph');

    await page.getByRole('textbox', {
      name: 'Password Show password'
    }).fill('Mojica17!');

    await page.getByRole('button', {
      name: 'Sign in'
    }).click();

    await page.getByRole('link', {
      name: 'Manage Accounts'
    }).click();

    await page.getByRole('button', {
      name: /^User/
    }).click();

    await page.waitForLoadState('networkidle');

    // Find the first deactivated row with an enabled Reactivate button.
    const targetUserRow = page.locator('tbody tr').filter({
      has: page.locator('button[aria-label*="Reactivate"]:not([disabled])'),
      hasText: /Disabled|Deactivated/i
    }).first();

    await targetUserRow.waitFor({
      state: 'visible',
      timeout: 20000
    });

    const workId = await targetUserRow.locator('td').nth(1).innerText();
    const userName = await targetUserRow.locator('td').nth(2).innerText();
    const currentStatus = await targetUserRow.locator('td').nth(4).innerText();

    console.log(
      `Selected disabled account for reactivation: ${workId} ${userName} ${currentStatus}`
    );

    const reactivateButton = targetUserRow.locator(
      'button[aria-label*="Reactivate"]'
    );

    await reactivateButton.waitFor({
      state: 'visible',
      timeout: 15000
    });
    await reactivateButton.click();

    const securityConfirmation = page.getByRole('textbox', {
      name: 'Type your admin email'
    });

    await securityConfirmation.waitFor({
      state: 'visible',
      timeout: 15000
    });
    await securityConfirmation.fill('smmojica@fit.edu.ph');

    const confirmReactivateButton = page.getByRole('button', {
      name: 'Reactivate Account',
      exact: true
    });

    await confirmReactivateButton.waitFor({
      state: 'visible',
      timeout: 15000
    });
    await confirmReactivateButton.click();

    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const updatedUserRow = page.locator('tbody tr', {
      hasText: workId
    }).filter({
      hasText: userName
    }).first();

    await updatedUserRow.waitFor({
      state: 'visible',
      timeout: 20000
    });

    const updatedStatus = await updatedUserRow.locator('td').nth(4).innerText();
    console.log(`After reactivation status: ${updatedStatus}`);

    if (!/Active|Verified/i.test(updatedStatus)) {
      throw new Error(
        `Reactivation may have failed. Current status: ${updatedStatus}`
      );
    }

    console.log(`Successfully reactivated: ${workId} ${userName}`);
  } finally {
    await browser.close();
  }
})();