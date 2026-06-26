import { test, expect, type Page } from '@playwright/test';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Create randomized staff account', async ({ page }: { page: Page }) => {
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

  // Philippine mobile format: 09 + 9 digits = 11 digits.
  const phoneNumber = `09${randomDigits(9)}`;

  // Strictly 10 digits:
  // 2010–2019 + 6 random digits
  // Example: 2010123456
  const year = Math.floor(Math.random() * 10) + 2010;
  const workId = `${year}${randomDigits(6)}`;

  console.log('Generated Staff Details:', {
    firstName,
    lastName,
    phoneNumber,
    workId
  });

  await page.goto('https://techreserve.farahkenawy.codes/');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('textbox', {
    name: 'Email address'
  }).fill('smmojica@fit.edu.ph');

  await page.getByRole('textbox', {
    name: 'Password Show password'
  }).fill('Mojica17!');

  await page.getByRole('button', {
    name: 'Sign in'
  }).click();

  await page.getByRole('link', {
    name: 'Manage Accounts'
  }).click();

  await page.getByRole('button', {
    name: /^Employee\b/
  }).click();

  await page.getByRole('button', {
    name: 'Add Account',
    exact: true
  }).click();

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill(lastName);

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill(firstName);

  await page.getByRole('textbox', {
    name: 'Phone'
  }).fill(phoneNumber);

  await page.getByRole('textbox', {
    name: 'Work ID Number'
  }).fill(workId);

  const createAccountButton = page.getByRole('button', {
    name: 'Create Account',
    exact: true
  });

  await expect(createAccountButton).toBeEnabled({ timeout: 15000 });

  await createAccountButton.click();

  console.log(
    `Staff account created: ${firstName} ${lastName} | ${workId} | ${phoneNumber}`
  );
});