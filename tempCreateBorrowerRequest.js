const { chromium } = require('@playwright/test');
const { generateRequestData } = require('./tests/Borrower/request-helpers');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const data = generateRequestData();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.getByRole('spinbutton', { name: 'No. of Participants *' }).fill(String(data.participants));
  await page.getByRole('textbox', { name: 'Activity Start Date *' }).fill(data.startDate);
  await page.getByLabel('Reservation Type *').selectOption(data.reservationType);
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
  if (data.reservationType === 'Venue') {
    await page.getByRole('button', { name: 'Select' }).nth(data.venueIndex).click();
    await page.getByRole('button', { name: 'Next: Additional Information' }).click();
  } else {
    if (data.reservationType === 'Both') {
      await page.getByRole('button', { name: 'Select' }).nth(data.venueIndex).click();
    }
    await page.getByRole('button', { name: 'Equipment' }).click();
    const equipmentItems = ['Arm Chairs', 'Flag Pole', 'Foldable Table', 'Microphone', 'Panel Boards'];
    for (let i = 0; i < equipmentItems.length; i++) {
      const equipmentName = equipmentItems[i];
      const quantity = data.equipmentQuantities[equipmentName] ?? 0;
      const input = page.getByRole('textbox', { name: `Quantity for ${equipmentName}` }).first();
      await input.fill(String(quantity));
      await page.getByRole('button', { name: i === equipmentItems.length - 1 ? 'Next: Additional Information' : 'Next', exact: true }).click();
    }
  }
  await page.getByRole('button', { name: 'Next: Supporting Documents' }).click();
  await page.getByRole('article').filter({ hasText: 'Activity ProposalNo file' }).getByRole('button').click();
  await page.getByRole('article').filter({ hasText: 'Activity ProposalNo file' }).locator('input[type="file"]').setInputFiles(data.proposalFilePath);
  await page.getByRole('button', { name: 'Next: Review Summary' }).click();
  await page.getByRole('button', { name: 'Submit Request' }).click();
  await page.getByRole('button', { name: 'Pending Requests' }).click();
  await page.waitForTimeout(3000);
  const rows = await page.locator('tbody tr').count();
  console.log('tbody row count', rows);
  for (let i = 0; i < rows; i++) {
    const row = page.locator('tbody tr').nth(i);
    console.log('row', i, await row.innerText());
    console.log('outerHTML', await row.evaluate(el => el.outerHTML));
  }
  await browser.close();
})();
