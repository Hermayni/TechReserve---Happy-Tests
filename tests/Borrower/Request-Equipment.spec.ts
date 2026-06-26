import { test, expect } from '@playwright/test';
import { generateRequestData } from './request-helpers';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});


test('test', async ({ page }) => {
  const data = generateRequestData();

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).click();
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.getByRole('spinbutton', { name: 'No. of Participants *' }).fill(String(data.participants));
  await page.getByRole('textbox', { name: 'Activity Start Date *' }).fill(data.startDate);
  await page.getByLabel('Reservation Type *').selectOption('Equipment');
  await page.getByRole('button', { name: 'Start Time Choose a start time' }).click();
  await page.getByRole('button', { name: data.startHourLabel }).click();
  await page.getByRole('button', { name: data.startMeridiem, exact: true }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('button', { name: 'End Time Choose an end time' }).click();
  await page.getByRole('button', { name: data.endHourLabel }).click();
  await page.getByRole('button', { name: data.endMeridiem, exact: true }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('textbox', { name: 'Activity Name / Title *' }).fill(data.activityName);
  await page.getByLabel('Purpose *').selectOption({ label: data.purpose });
  await page.getByRole('button', { name: 'Next: Select Venue / Equipment' }).click();

  // Equipment-only flow
  await page.getByRole('button', { name: 'Equipment' }).click();

  // Match every quantity input in page order, since many equipment names repeat
  const quantityInputs = page.getByRole('textbox', { name: /^Quantity for / });
  const count = await quantityInputs.count();

  const quantities = Object.values(data.equipmentQuantities);
  for (let i = 0; i < count; i++) {
    const input = quantityInputs.nth(i);
    const quantity = quantities[i] ?? 0;
    await input.fill(String(quantity));

    const isLast = i === count - 1;
    await page.getByRole('button', { name: isLast ? 'Next: Additional Information' : 'Next', exact: true }).click();
  }

  await page.getByRole('button', { name: 'Next: Supporting Documents' }).click();
  await page.getByRole('article').filter({ hasText: 'Activity ProposalNo file' }).getByRole('button').click();
  await page.getByRole('article').filter({ hasText: 'Activity ProposalNo file' }).locator('input[type="file"]').setInputFiles(data.proposalFilePath);
  await page.getByRole('button', { name: 'Next: Review Summary' }).click();
  await page.getByRole('button', { name: 'Submit Request' }).click();
  await page.getByRole('button', { name: 'Pending Requests' }).click();
});