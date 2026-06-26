const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://techreserve.farahkenawy.codes/clerk-login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('prdelossantos@fit.edu.ph');
  await page.getByRole('textbox', { name: 'Password Show password' }).fill('Paricce123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: 'Account Settings', exact: true }).click();
  await page.waitForLoadState('networkidle');

  const profileImgs = page.locator('img[alt="Profile photo"]');
  console.log('initial profileImgs count', await profileImgs.count());
  for (let i = 0; i < await profileImgs.count(); i++) {
    const img = profileImgs.nth(i);
    console.log('initial img', i, await img.getAttribute('src'));
    console.log(await img.evaluate(e => e.closest('div')?.outerHTML?.slice(0, 500)));
  }

  const profileInput = page.locator('input[type=file]#profilePhoto');
  console.log('profileInput count', await profileInput.count());
  console.log('profileInput outerHTML', await profileInput.first().evaluate(e => e.outerHTML));
  const parent = await profileInput.first().evaluate(e => e.parentElement?.outerHTML?.slice(0, 800));
  console.log('profileInput parent', parent);

  const imgBase64 = '/9j/4AAQSkZJRgABAQEASABIAAD/2wCEAAkGBxISEhUQEhIVFhUVFRUVFRUVFRUVFRUWFhUVFRUYHSggGBolHRUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGxAQGy8lICYtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLv/AABEIAJ8BPgMBIgACEQEDEQH/xAAZAAADAQEBAAAAAAAAAAAAAAAEBQYHAwP/xAAiEAACAQQCAgMAAAAAAAAAAAABAgMEBRESIQYxQVEiQmH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABkRAQADAQEAAAAAAAAAAAAAAAIAAQMRIf/aAAwDAQACEQMRAD8A8xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2Q==';
  await profileInput.setInputFiles([{ name: 'avatar1.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(imgBase64, 'base64') }]);
  console.log('set input files done');

  const afterUploadImgs = page.locator('img[alt="Profile photo"]');
  console.log('after upload images count', await afterUploadImgs.count());
  for (let i = 0; i < await afterUploadImgs.count(); i++) {
    const img = afterUploadImgs.nth(i);
    console.log('after upload img', i, await img.getAttribute('src'));
  }

  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.waitForSelector('text=Account settings updated.', { timeout: 10000 });
  console.log('saved changes done');

  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: 'Account Settings', exact: true }).click();
  await page.waitForLoadState('networkidle');

  const afterSaveImgs = page.locator('img[alt="Profile photo"]');
  console.log('after save images count', await afterSaveImgs.count());
  for (let i = 0; i < await afterSaveImgs.count(); i++) {
    const img = afterSaveImgs.nth(i);
    console.log('after save img', i, await img.getAttribute('src'));
  }

  await browser.close();
})();
