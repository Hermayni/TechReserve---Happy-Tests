import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});


test('sad add venue - missing venue name blocks saving', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Manage Facilities' }).click();
  await page.getByRole('button', { name: 'Add Venue', exact: true }).click();
  await page.getByLabel('Floor *').selectOption({ label: '1st Floor' });
  await page.getByRole('textbox', { name: 'Location *' })
    .fill('Negative Test Building');
  await page.getByRole('spinbutton', { name: 'Capacity * People' }).fill('50');
  await page.getByRole('textbox', { name: 'Reservation Availability Start Date *' })
    .fill(new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  await page.getByLabel('Operational Status *').selectOption({
    label: 'Active'
  });
  await page.getByLabel('Room Availability *').selectOption({
    label: 'Available'
  });

  await page.getByRole('button', { name: 'Save Venue', exact: true }).click();

  await expect(page.getByRole('textbox', { name: 'Venue Name *' })).toBeVisible();
});

test('sad add equipment - missing category blocks generated IDs and saving', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Manage Facilities' }).click();
  await page.getByRole('button', { name: 'Equipment', exact: true }).click();
  await page.getByRole('button', { name: 'Add Equipment' }).click();

  await page.getByRole('textbox', { name: 'Equipment Name *' })
    .fill(`Negative Equipment ${Date.now()}`);

  await page.getByRole('textbox', { name: 'Equipment Brand *' }).fill('SadBrand');
  await page.getByRole('textbox', { name: 'Description *' })
    .fill('Negative test equipment should not be saved without a category.');

  await page.locator('footer').getByRole('button', { name: 'Add Equipment' }).click();

  await expect(page.getByLabel('Equipment Type/Category *')).toBeVisible();
  await expect(page.getByLabel(/QR Code|Barcode/i))
    .not.toHaveValue(/^\d{2}(\d{3}|#{3})$/);
  await expect(page.getByLabel(/Asset ID/i))
    .not.toHaveValue(/^F\d{3}-\d{3}-(\d{3}|#{3})$/);
});
