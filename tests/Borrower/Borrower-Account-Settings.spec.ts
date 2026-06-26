import { test, expect } from '@playwright/test';

declare const Buffer: any;

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

// This test now randomizes the phone number and profile picture, then
// verifies the saved values differ from the originals.
test('test', async ({ page }) => {
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Email address' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  const settingsButton = page.getByRole('button', { name: 'Settings', exact: true });
  const accountSettingsLink = page.getByRole('link', { name: 'Account Settings', exact: true });
  await settingsButton.click();
  await accountSettingsLink.click();

  const phoneInput = page.getByRole('textbox', { name: /^Phone Number/ });
  const profileButton = page.locator('input[type=file]#profilePhoto');

  // Capture original values
  const originalPhone = await phoneInput.inputValue();
  const avatarImg = page.locator('div.profile-photo img[alt="Profile photo"]').first();
  let originalSrc = null;
  try {
    originalSrc = await avatarImg.getAttribute('src');
  } catch (e) {
    originalSrc = null;
  }

  // Generate a new random 10-digit phone number starting with 9
  const newPhone = '9' + Math.floor(100000000 + Math.random() * 900000000).toString();
  await phoneInput.click();
  await phoneInput.fill(newPhone);

  // Two tiny different 1x1 JPEG images (base64) used as payloads so we don't rely on external files.
  const imgBase641 = '/9j/4AAQSkZJRgABAQEASABIAAD/2wCEAAkGBxISEhUQEhIVFhUVFRUVFRUVFRUVFRUWFhUVFRUYHSggGBolHRUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGxAQGy8lICYtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLv/AABEIAJ8BPgMBIgACEQEDEQH/xAAZAAADAQEBAAAAAAAAAAAAAAAEBQYHAwP/xAAiEAACAQQCAgMAAAAAAAAAAAABAgMEBRESIQYxQVEiQmH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABkRAQADAQEAAAAAAAAAAAAAAAIAAQMRIf/aAAwDAQACEQMRAD8A8xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2Q==';
  const imgBase642 = '/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFhUXGR8aGBgYGR0aGhgYGB0aGhgaHSggGholHRgXITEhJSkrLi4uGB8zODMsNygtLisBCgoKDg0OGxAQGy0lHyUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLv/AABEIAKAAoAMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABQYCAwQBB//EADkQAAIBAwMCBAQEBwAAAAAAAAECAwAEEQUSITFBEyJRYXGBkTKRscHR8COB0RQjQmJy/8QAGQEBAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAJxEBAAICAQQCAgMAAAAAAAAAAQIDEQQSITFBUYETImFxgZHwkaH/2gAMAwEAAhEDEQA/AN8gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/2Q==';

  const curSrc = originalSrc || '';
  const candidate1 = `data:image/jpeg;base64,${imgBase641}`;
  const candidate2 = `data:image/jpeg;base64,${imgBase642}`;
  const pickBase64 = curSrc === candidate1 ? imgBase642 : curSrc === candidate2 ? imgBase641 : Math.random() < 0.5 ? imgBase641 : imgBase642;
  const fileName = curSrc === candidate1 ? 'avatar2.jpg' : curSrc === candidate2 ? 'avatar1.jpg' : Math.random() < 0.5 ? 'avatar1.jpg' : 'avatar2.jpg';

  await profileButton.setInputFiles([{ name: fileName, mimeType: 'image/jpeg', buffer: Buffer.from(pickBase64, 'base64') }]);

  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.locator('text=Account settings updated.')).toBeVisible({ timeout: 15000 });

  // Re-open account settings to ensure values are loaded from server
  await settingsButton.click();
  await accountSettingsLink.click();

  await expect(page.locator(`text=${newPhone}`)).toBeVisible({ timeout: 10000 });
  const reopenedPhoneInput = page.getByRole('textbox', { name: /^Phone Number/ });
  const savedPhone = await reopenedPhoneInput.inputValue().catch(() => '');
  if (savedPhone) {
    expect(savedPhone).toBe(newPhone);
    expect(savedPhone).not.toBe(originalPhone);
  }

  // Requery the avatar element after reopening settings, with polling since
  // the new image src may take a moment to propagate after upload.
  await expect(async () => {
    const reopenedAvatarImg = page.locator('div.profile-photo img[alt="Profile photo"]').first();
    const newSrc = await reopenedAvatarImg.getAttribute('src');
    expect(newSrc).not.toBeNull();
    if (originalSrc) {
      expect(newSrc).not.toBe(originalSrc);
    }
  }).toPass({ timeout: 15000, intervals: [500, 1000, 2000] });
});