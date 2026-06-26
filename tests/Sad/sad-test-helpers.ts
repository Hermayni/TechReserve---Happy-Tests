import { expect, type Page } from '@playwright/test';

export const APP_URL = 'https://techreserve.farahkenawy.codes';

export async function loginAsAdmin(page: Page) {
  await page.goto(`${APP_URL}/clerk-login`);
  await page.getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');
  await page.getByRole('button', { name: 'Sign in' }).click();
}

export async function loginAsBorrower(page: Page) {
  await page.goto(`${APP_URL}/clerk-login`);
  await page.getByRole('textbox', { name: 'Email address' })
    .fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' })
    .fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
}

export async function expectUrlToStay(page: Page, urlBefore: string) {
  await page.waitForTimeout(500);
  expect(page.url()).toBe(urlBefore);
}

export async function expectRequiredFieldBlocked(page: Page, selector: string) {
  const field = page.locator(selector);

  await expect(field).toBeVisible();

  const validationMessage = await field.evaluate((element) => {
    const input = element as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    return input.validationMessage;
  });

  expect(validationMessage.length).toBeGreaterThan(0);
}
