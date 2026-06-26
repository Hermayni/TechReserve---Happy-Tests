import { test, expect } from '@playwright/test';
import path from 'path';

test.use({
  viewport: { height: 800, width: 1520 }
});

test('admin denies a borrower request (deterministic)', async ({ page }) => {
  const uniqueActivity = `AUTO-TEST-${Date.now()}`;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() + 7);
  const startDateStr = startDate.toISOString().slice(0, 10);

  // Create a borrower request with a fixed, deterministic Venue flow.
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'New Reservation' }).click();
  await page.getByRole('spinbutton', { name: 'No. of Participants *' }).fill('10');
  await page.getByRole('textbox', { name: 'Activity Start Date *' }).fill(startDateStr);
  await page.getByLabel('Reservation Type *').selectOption('Venue');
  await page.getByRole('button', { name: 'Start Time Choose a start time' }).click();
  await page.getByRole('button', { name: '10' }).click();
  await page.getByRole('button', { name: 'AM', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('button', { name: 'End Time Choose an end time' }).click();
  await page.getByRole('button', { name: '12' }).click();
  await page.getByRole('button', { name: 'PM', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('textbox', { name: 'Activity Name / Title *' }).fill(uniqueActivity);
  await page.getByLabel('Purpose *').selectOption({ label: 'Seminar' });
  await page.getByRole('button', { name: 'Next: Select Venue / Equipment' }).click();
  await page.getByRole('button', { name: 'Select' }).first().click();
  await page.getByRole('button', { name: 'Next: Additional Information' }).click();
  await page.getByRole('button', { name: 'Next: Supporting Documents' }).click();

  const proposalPath = path.resolve(
    __dirname,
    '..',
    '..',
    'fixtures',
    'supporting-documents',
    '[DONE]-DaTams-Appendix D Community Research.pdf',
  );
  const fileInputArticle = page.getByRole('article').filter({ hasText: 'Activity ProposalNo file' });
  await fileInputArticle.getByRole('button').click();
  await fileInputArticle.locator('input[type="file"]').setInputFiles(proposalPath);
  await page.getByRole('button', { name: 'Next: Review Summary' }).click();
  await page.getByRole('button', { name: 'Submit Request' }).click();
  await page.getByRole('button', { name: 'Pending Requests' }).click();
  await page.waitForSelector('tbody tr', { timeout: 15000 });

  // Now sign in as admin and deny the newly created request
  await page.context().clearCookies();
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Pending Requests' }).click();

  // Wait for table rows to load then reject the first pending request row.
  await page.waitForSelector('tbody tr', { timeout: 15000 });
  const firstPendingRow = page.locator('tbody tr').first();
  await expect(firstPendingRow).toHaveCount(1, { timeout: 15000 });
  await firstPendingRow.getByLabel('Reject Request').click();

  // Fill remarks and confirm rejection
  await page.getByRole('textbox', { name: 'Remarks (Required) 0 /' }).fill('No APF');
  await page.getByRole('textbox', { name: 'Admin Email' }).fill('smmojica@fit.edu.ph');
  await page.getByRole('button', { name: 'Deny Request' }).click();
  await page.waitForTimeout(1000);
});
