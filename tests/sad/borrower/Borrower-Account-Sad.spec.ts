import { test, expect } from '@playwright/test';
import { loginAsBorrower } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sad account settings - invalid phone number is not accepted', async ({ page }) => {
  await loginAsBorrower(page);

  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: 'Account Settings', exact: true }).click();

  const phoneInput = page.getByRole('textbox', { name: /^Phone Number/ });
  const originalPhone = await phoneInput.inputValue();

  await phoneInput.fill('abc');

  const saveChangesButton = page.getByRole('button', { name: 'Save Changes' });

  if (await saveChangesButton.isEnabled()) {
    await saveChangesButton.click();
    await expect(page.locator('text=Account settings updated.')).not.toBeVisible({
      timeout: 1500
    });
  } else {
    await expect(saveChangesButton).toBeDisabled();
  }

  await phoneInput.fill(originalPhone);
});
