import { test, expect } from '@playwright/test';
import { generateRequestData } from '../../happy/borrower/request-helpers';
import { expectUrlToStay, loginAsBorrower } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sad reservation - missing required first-step fields does not continue', async ({ page }) => {
  await loginAsBorrower(page);
  await page.getByRole('button', { name: 'New Reservation' }).click();

  const urlBefore = page.url();
  await page.getByRole('button', { name: 'Next: Select Venue / Equipment' }).click();

  await expectUrlToStay(page, urlBefore);
  await expect(
    page.getByRole('spinbutton', { name: 'No. of Participants *' })
  ).toBeVisible();
});

test('sad venue request - cannot continue without selecting a venue', async ({ page }) => {
  const data = generateRequestData();

  await loginAsBorrower(page);
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.getByRole('spinbutton', { name: 'No. of Participants *' })
    .fill(String(data.participants));
  await page.getByRole('textbox', { name: 'Activity Start Date *' })
    .fill(data.startDate);
  await page.getByLabel('Reservation Type *').selectOption('Venue');
  await page.getByRole('textbox', { name: 'Activity Name / Title *' })
    .fill(data.activityName);
  await page.getByLabel('Purpose *').selectOption({ label: data.purpose });
  await page.getByRole('button', { name: 'Next: Select Venue / Equipment' }).click();

  const urlBefore = page.url();
  await page.getByRole('button', { name: 'Next: Additional Information' }).click();

  await expectUrlToStay(page, urlBefore);
  await expect(page.getByRole('button', { name: 'Select' }).first()).toBeVisible();
});

test('sad equipment request - cannot continue with zero equipment quantities', async ({ page }) => {
  const data = generateRequestData();

  await loginAsBorrower(page);
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.getByRole('spinbutton', { name: 'No. of Participants *' })
    .fill(String(data.participants));
  await page.getByRole('textbox', { name: 'Activity Start Date *' })
    .fill(data.startDate);
  await page.getByLabel('Reservation Type *').selectOption('Equipment');
  await page.getByRole('textbox', { name: 'Activity Name / Title *' })
    .fill(data.activityName);
  await page.getByLabel('Purpose *').selectOption({ label: data.purpose });
  await page.getByRole('button', { name: 'Next: Select Venue / Equipment' }).click();
  await page.getByRole('button', { name: 'Equipment' }).click();

  const quantityInputs = page.getByRole('textbox', { name: /^Quantity for / });
  const count = await quantityInputs.count();

  for (let index = 0; index < count; index++) {
    await quantityInputs.nth(index).fill('0');
  }

  const urlBefore = page.url();
  await page.getByRole('button', { name: /Next|Next: Additional Information/ }).last().click();

  await expectUrlToStay(page, urlBefore);
});
