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

test('Add randomized venue', async ({ page }: { page: Page }) => {
  const randomItem = <T>(items: T[]): T =>
    items[Math.floor(Math.random() * items.length)];

  const randomDigits = (length: number): string =>
    Array.from(
      { length },
      () => Math.floor(Math.random() * 10)
    ).join('');

  const venueTypes: string[] = [
    'Study Area',
    'Computer Laboratory',
    'Training Room',
    'Conference Room',
    'Lecture Room',
    'Discussion Room',
    'Activity Room',
    'Collaboration Space',
    'Innovation Hub',
    'Multi-Purpose Room'
  ];

  const locations: string[] = [
    'Technology Building',
    'Main Building',
    'Annex Building',
    'Innovation Center',
    'Library Building',
    'Academic Building',
    'Student Center'
  ];

  const floors: string[] = [
    '1st Floor',
    '2nd Floor',
    '3rd Floor',
    '4th Floor',
    '5th Floor',
    '6th Floor',
    '7th Floor',
    '8th Floor'
  ];

  const venueType = randomItem(venueTypes);
  const building = randomItem(locations);
  const floor = randomItem(floors);

  // Makes the venue name unique every test run.
  // Example: Study Area 638492
  const uniqueCode = `${Date.now().toString().slice(-5)}${randomDigits(2)}`;
  const generatedVenueName = `${venueType} ${uniqueCode}`;

  // Random capacity between 20 and 300 people.
  const capacity = Math.floor(Math.random() * 281) + 20;

  // Random availability date from tomorrow up to 60 days later.
  const date = new Date();
  date.setDate(date.getDate() + 1 + Math.floor(Math.random() * 60));

  const reservationAvailabilityStartDate = date.toISOString().split('T')[0];

  const generatedLocation = `${building}, ${floor}`;

  console.log('Generated Venue Details:', {
    generatedVenueName,
    floor,
    generatedLocation,
    capacity,
    reservationAvailabilityStartDate
  });

  await page.goto('https://techreserve.farahkenawy.codes/');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');

  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Manage Facilities' }).click();

  await page.getByRole('button', {
    name: 'Add Venue',
    exact: true
  }).click();

  await page.getByRole('textbox', {
    name: 'Venue Name *'
  }).fill(generatedVenueName);

  await page.getByLabel('Floor *').selectOption({
    label: floor
  });

  await page.getByRole('textbox', {
    name: 'Location *'
  }).fill(generatedLocation);

  await page.getByRole('spinbutton', {
    name: 'Capacity * People'
  }).fill(String(capacity));

  await page.getByRole('textbox', {
    name: 'Reservation Availability Start Date *'
  }).fill(reservationAvailabilityStartDate);

  await page.getByLabel('Operational Status *').selectOption({
    label: 'Active'
  });

  await page.getByLabel('Room Availability *').selectOption({
    label: 'Available'
  });


  await page.getByRole('button', {
    name: 'Save Venue',
    exact: true
  }).click();

  console.log(`Venue successfully added: ${generatedVenueName}`);
});
