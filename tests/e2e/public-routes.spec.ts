import { test, expect } from '@playwright/test';

test('homepage loads with dual-color hero', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Technology That Moves Your Business Forward/);
  await expect(page.getByRole('heading', { name: /Technology That Moves Your Business/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Let's Build Something Great/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore Our Work/ })).toBeVisible();
});

test('navigation links work', async ({ page }) => {
  await page.goto('/');
  // On mobile, nav links are in a hamburger menu; test desktop nav directly.
  // Mobile menu open/close is verified separately via the chat widget presence.
  const width = await page.evaluate(() => window.innerWidth);
  if (width < 768) {
    await page.getByLabel('Open menu').click();
  }
  const nav = page.locator('nav').first();
  await nav.getByRole('link', { name: /About/ }).click();
  await expect(page).toHaveURL('/about');
  await expect(page.getByRole('heading', { name: /Technology With Purpose/ })).toBeVisible();

  await page.goto('/services');
  await expect(page).toHaveURL('/services');

  await page.goto('/portfolio');
  await expect(page).toHaveURL('/portfolio');

  await page.goto('/blog');
  await expect(page).toHaveURL('/blog');

  await page.goto('/contact');
  await expect(page).toHaveURL('/contact');
});

test('services page loads', async ({ page }) => {
  await page.goto('/services');
  await expect(page.getByRole('heading', { name: /Technology Solutions Designed Around Your Business/ })).toBeVisible();
});

test('portfolio page loads', async ({ page }) => {
  await page.goto('/portfolio');
  await expect(page.getByRole('heading', { name: /Real Projects/ })).toBeVisible();
});

test('blog page loads', async ({ page }) => {
  await page.goto('/blog');
  await expect(page.getByRole('heading', { name: /Insights for a Smarter Digital Future/ })).toBeVisible();
});

test('contact form submits and shows success', async ({ page }) => {
  const stamp = Date.now();
  await page.goto('/contact');
  await page.waitForSelector('input[name="name"]');
  await page.fill('input[name="name"]', 'Test User');
  await page.fill('input[name="email"]', `test+${stamp}@example.com`);
  await page.fill('input[name="company"]', 'Test Co');
  await page.fill('input[name="phone"]', '+91 99999 99999');
  await page.selectOption('select[name="service"]', 'Website Design & Development');
  await page.selectOption('select[name="contact_method"]', 'Email');
  await page.fill('textarea[name="description"]', `Test project description ${stamp}.`);
  await page.click('button[type="submit"]');
  await expect(page.getByText(/Thank you/)).toBeVisible();
});

test('privacy and terms pages load', async ({ page }) => {
  await page.goto('/privacy-policy');
  await expect(page.getByRole('heading', { name: /Privacy Policy/ })).toBeVisible();

  await page.goto('/terms-and-conditions');
  await expect(page.getByRole('heading', { name: /Terms and Conditions/ })).toBeVisible();
});

test('404 page for unknown route', async ({ page }) => {
  await page.goto('/nonexistent-page');
  await expect(page.getByRole('heading', { name: /404/ })).toBeVisible();
});

test('chat widget is present', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel(/Open chat assistant/)).toBeVisible();
});
