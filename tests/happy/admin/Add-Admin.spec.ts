import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Create admin with random details', async ({ page }) => {
  // Random name lists
  const firstNames = [
    'Adrian', 'Bianca', 'Carlo', 'Diana', 'Ethan',
    'Frances', 'Gabriel', 'Hannah', 'Ivan', 'Jasmine',
    'Kevin', 'Lara', 'Marco', 'Nicole', 'Paolo',
    'Queenie', 'Rafael', 'Sofia', 'Tristan', 'Vanessa'
  ];

  const lastNames = [
    'Santos', 'Reyes', 'Cruz', 'Garcia', 'Mendoza',
    'Torres', 'Ramos', 'Castillo', 'Flores', 'Villanueva',
    'Gonzales', 'Navarro', 'Aquino', 'Salazar', 'Mercado',
    'DeLeon', 'Bautista', 'Domingo', 'Fernandez', 'Lim'
  ];

  const randomItem = <T>(items: T[]): T =>
    items[Math.floor(Math.random() * items.length)];

  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);

  const year = Math.floor(Math.random() * 10) + 2010;
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  const workId = `${year}${randomNumber}`;
  // Example: John Santos = jsantos@feutech.edu.ph
  const adminEmail =
    `${firstName.charAt(0).toLowerCase()}${lastName.toLowerCase()}` +
    '@feutech.edu.ph';

  console.log('Generated Admin Details:', {
    firstName,
    lastName,
    workId,
    adminEmail
  });

  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');

  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');

  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Requests Hub' }).click();
await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('button', { name: 'Add Account' }).click();

  await page.getByRole('textbox', { name: 'ID Number' }).fill(workId);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Admin Email' }).fill(adminEmail);

  await page.getByRole('textbox', { name: 'Security Confirmation' })
    .fill('smmojica@fit.edu.ph');

  await page.getByRole('button', { name: 'Create Admin' }).click();
});