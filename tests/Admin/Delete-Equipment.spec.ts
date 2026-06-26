import { test, expect, type Page } from '@playwright/test';
import {
  clickCreatedEquipmentDeleteButton,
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

test('create then delete only the generated equipment', async ({ page }: { page: Page }) => {
  const uniqueCode = `${Date.now().toString().slice(-6)}${randomDigits(2)}`;
  const equipmentName = `AUTO-DELETE Equipment ${uniqueCode}`;
  const brand = 'AutomationDelete';

  await loginAsAdmin(page);
  await page.getByRole('link', { name: 'Manage Facilities' }).click();
  await page.getByRole('button', { name: 'Equipment', exact: true }).click();
  await page.getByRole('button', { name: 'Add Equipment' }).click();

  await page.getByRole('textbox', { name: 'Equipment Name *' })
    .fill(equipmentName);

  const categorySelect = page.getByLabel('Equipment Type/Category *');
  const firstCategoryValue = await categorySelect.locator('option').evaluateAll(
    (options: HTMLOptionElement[]) =>
      options.find((option) => option.value && !option.disabled)?.value ?? ''
  );

  await categorySelect.selectOption(firstCategoryValue);

  await expect(page.getByLabel(/QR Code|Barcode/i))
    .toHaveValue(/^\d{2}(\d{3}|#{3})$/);
  await expect(page.getByLabel(/Asset ID/i))
    .toHaveValue(/^F\d{3}-\d{3}-(\d{3}|#{3})$/);

  await page.getByRole('textbox', { name: 'Equipment Brand *' }).fill(brand);
  await page.getByRole('textbox', { name: 'Description *' })
    .fill(`${equipmentName} is temporary equipment created for delete testing.`);

  await page.locator('footer').getByRole('button', {
    name: 'Add Equipment'
  }).click();

  await expect(page.getByText(equipmentName, { exact: true }))
    .toBeVisible({ timeout: 20000 });

  await clickCreatedEquipmentDeleteButton(page, equipmentName);
  await fillDeleteSecurityConfirmation(page);
  await page.getByRole('button', { name: 'Delete Equipment', exact: true }).click();

  await expect(page.getByText(equipmentName, { exact: true }))
    .not.toBeVisible({ timeout: 20000 });

  console.log(`Created and deleted equipment: ${equipmentName}`);
});
