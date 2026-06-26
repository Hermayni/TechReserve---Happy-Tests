import { test, expect, type Page } from '@playwright/test';

test.use({
  viewport: {
    width: 1520,
    height: 800,
  },
  launchOptions: {
    slowMo: 700,
  },
});


test('Update randomized staff account information', async ({ page }: { page: Page }) => {
  const randomItem = <T>(items: T[]): T =>
    items[Math.floor(Math.random() * items.length)];

  const randomDigits = (length: number): string =>
    Array.from(
      { length },
      () => Math.floor(Math.random() * 10)
    ).join('');

  const firstNames: string[] = [
    'Adrian',
    'Bianca',
    'Carlo',
    'Diana',
    'Ethan',
    'Frances',
    'Gabriel',
    'Hannah',
    'Ivan',
    'Jasmine',
    'Kevin',
    'Lara',
    'Marco',
    'Nicole',
    'Paolo',
    'Queenie',
    'Rafael',
    'Sofia',
    'Tristan',
    'Vanessa'
  ];

  const lastNames: string[] = [
    'Santos',
    'Reyes',
    'Cruz',
    'Garcia',
    'Mendoza',
    'Torres',
    'Ramos',
    'Castillo',
    'Flores',
    'Villanueva',
    'Gonzales',
    'Navarro',
    'Aquino',
    'Salazar',
    'Mercado',
    'DeLeon',
    'Bautista',
    'Domingo',
    'Fernandez',
    'Lim'
  ];

  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);
  const phoneNumber = `9${randomDigits(9)}`;

  console.log('Generated Staff Update Details:', {
    firstName,
    lastName,
    phoneNumber
  });

  await page.goto('https://techreserve.farahkenawy.codes/');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Manage Accounts' }).click();
  await page.getByRole('button', { name: /^Employee\b/ }).click();

  const editButtons = page.locator(
    '.manage-accounts-icon-button.manage-accounts-icon-button--edit'
  );

  await expect(editButtons.first()).toBeVisible({ timeout: 15000 });

  const editButtonCount = await editButtons.count();
  const selectedEditButton = editButtons.nth(
    Math.floor(Math.random() * editButtonCount)
  );

  await selectedEditButton.click();

  await page.getByRole('textbox', { name: 'First Name:' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Last Name:' }).fill(lastName);
  await page.getByRole('textbox', { name: 'Phone Number:' }).fill(phoneNumber);

  const saveChangesButton = page.getByRole('button', {
    name: 'Save Changes',
    exact: true
  });

  await expect(saveChangesButton).toBeEnabled({ timeout: 15000 });
  await saveChangesButton.click();

  console.log(
    `Staff account updated: ${firstName} ${lastName} | ${phoneNumber}`
  );
});
