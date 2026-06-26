import { test, expect, Page } from '@playwright/test';
import path from 'path';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Add randomized equipment', async ({ page }: { page: Page }) => {
  const randomItem = <T>(items: T[]): T =>
    items[Math.floor(Math.random() * items.length)];

  const randomDigits = (length: number): string =>
    Array.from(
      { length },
      () => Math.floor(Math.random() * 10)
    ).join('');

  const equipmentNames: string[] = [
    'Podium',
    'Projector Stand',
    'Extension Cable',
    'Wireless Microphone',
    'Tripod',
    'Whiteboard',
    'Folding Table',
    'Monoblock Chair',
    'Laptop Cart',
    'Portable Speaker',
    'Display Monitor',
    'Camera Stand'
  ];

  const brands: string[] = [
    'Woody',
    'TechPro',
    'OfficeMax',
    'EventWorks',
    'FurniPlus',
    'VisionTech',
    'SoundWave',
    'CampusGear'
  ];

  const equipmentName = randomItem(equipmentNames);
  const brand = randomItem(brands);

  const uniqueCode = `${Date.now().toString().slice(-5)}${randomDigits(2)}`;
  const generatedEquipmentName = `${equipmentName} ${uniqueCode}`;

  const barcode = `${Date.now().toString().slice(-10)}${randomDigits(2)}`;
  const assetId = `F${randomDigits(3)}-${randomDigits(3)}-${randomDigits(3)}`;

  const description =
    `${generatedEquipmentName} is a ${brand} equipment item added automatically ` +
    `for Playwright testing. It is available for campus events, reservations, and facility operations.`;

  console.log('Generated Equipment Details:', {
    generatedEquipmentName,
    brand,
    barcode,
    assetId
  });

  await page.goto('https://techreserve.farahkenawy.codes/');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');

  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Manage Facilities' }).click();
await page.getByRole('button', {name: 'Equipment', exact: true}).click();
  await page.getByRole('button', { name: 'Add Equipment' }).click();

  await page.getByRole('textbox', { name: 'Equipment Name *' })
    .fill(generatedEquipmentName);

  const categorySelect = page.getByLabel('Equipment Type/Category *');

  type CategoryOption = {
    value: string;
    text: string;
  };

  const categoryOptions: CategoryOption[] =
    await categorySelect.locator('option').evaluateAll(
      (options: HTMLOptionElement[]) =>
        options
          .filter((option: HTMLOptionElement) =>
            option.value && !option.disabled
          )
          .map((option: HTMLOptionElement) => ({
            value: option.value,
            text: option.textContent?.trim() || ''
          }))
    );

  const selectedCategory = randomItem(categoryOptions);

  await categorySelect.selectOption(selectedCategory.value);

  console.log(`Selected category: ${selectedCategory.text}`);

  await page.getByRole('textbox', { name: 'Equipment Brand *' })
    .fill(brand);

  await page.getByRole('textbox', { name: 'Description *' })
    .fill(description);

  await page.getByRole('textbox', {
    name: /Barcode \* Unique barcode for/i
  }).fill(barcode);

  await page.getByRole('textbox', {
    name: /Asset ID \* Use the format/i
  }).fill(assetId);


  await page.locator('footer').getByRole('button', {
    name: 'Add Equipment'
  }).click();

  console.log(`Equipment successfully added: ${generatedEquipmentName}`);
});