import { test, expect } from '@playwright/test';
import { loginAsAdmin } from '../../shared/sad-test-helpers';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('sad task assignment - missing task name blocks create', async ({ page }) => {
  await loginAsAdmin(page);

  await page.getByRole('link', { name: 'Task Assignments' }).click();
  await page.getByRole('button', { name: '+ Assign Task' }).click();

  await page.getByRole('textbox', { name: 'Description' })
    .fill('This sad test intentionally leaves the task name blank.');

  const createButton = page.getByRole('button', { name: /^Create$/i });

  if (await createButton.isEnabled()) {
    await createButton.click();
    await expect(page.getByRole('textbox', { name: 'Task Name' })).toBeVisible();
  } else {
    await expect(createButton).toBeDisabled();
  }
});
