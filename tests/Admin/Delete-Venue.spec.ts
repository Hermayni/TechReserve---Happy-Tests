import { test, expect, type Page } from '@playwright/test';
import {
  fillDeleteSecurityConfirmation,
  loginAsAdmin,
  randomDigits
} from './delete-test-helpers';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});

test('create then delete only the generated venue', async ({ page }: { page: Page }) => {
  test.setTimeout(120000);

  const uniqueCode = `${Date.now().toString().slice(-6)}${randomDigits(2)}`;
  const venueName = `AAA AUTO DELETE Venue ${uniqueCode}`;
  const location = `Automation Delete Building ${uniqueCode}`;
  const reservationAvailabilityStartDate = new Date(Date.now() + 86400000)
    .toISOString()
    .slice(0, 10);

  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Manage Facilities' }).click();
  await page.getByRole('button', { name: 'Add Venue', exact: true }).click();

  await page.getByRole('textbox', { name: 'Venue Name *' }).fill(venueName);
  await page.getByLabel('Floor *').selectOption({ label: '1st Floor' });
  await page.getByRole('textbox', { name: 'Location *' }).fill(location);
  await page.getByRole('spinbutton', { name: 'Capacity * People' }).fill('25');
  await page.getByRole('textbox', {
    name: 'Reservation Availability Start Date *'
  }).fill(reservationAvailabilityStartDate);
  await page.getByLabel('Operational Status *').selectOption({
    label: 'Active'
  });
  await page.getByLabel('Room Availability *').selectOption({
    label: 'Available'
  });
  await page.getByRole('textbox', { name: 'Description' })
    .fill(`${venueName} was created automatically for delete testing.`);

  await page.getByRole('button', { name: 'Save Venue', exact: true }).click();

  await expect(page.getByRole('heading', { name: 'Add Venue' }))
    .not.toBeVisible({ timeout: 30000 });

  await page.getByRole('link', { name: 'Manage Facilities' }).click();
  await page.getByRole('button', { name: 'Venues', exact: true }).click();

  const perPageSelect = page.getByLabel(/per page/i);

  if (await perPageSelect.isVisible().catch(() => false)) {
    await perPageSelect.selectOption('12');
  }

  const createdVenueCard = page.locator('article', {
    hasText: venueName
  }).first();

  await expect(createdVenueCard).toBeVisible({ timeout: 20000 });
  await createdVenueCard
    .locator('.manage-facilities-venue-directory-delete')
    .click();

  await fillDeleteSecurityConfirmation(page);
  await page.getByRole('button', { name: 'Delete Venue', exact: true }).click();

  await expect(createdVenueCard).not.toBeVisible({ timeout: 20000 });

  console.log(`Created and deleted venue: ${venueName}`);
});
