import { test, expect } from '@playwright/test';

test('email focus → heart eyes, hands rest', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const pip = page.locator('[data-part="pip"]');
  const email = page.getByRole('textbox', { name: 'Email' });

  // Initial state: idle/dotted eyes, hands resting
  await expect(pip).toHaveAttribute('data-face', /idle|blink/);
  await expect(pip).toHaveAttribute('data-hands', 'rest');

  // Focus email field
  await email.click();
  await page.waitForTimeout(200);

  // Heart eyes should appear when email is focused
  await expect(pip).toHaveAttribute('data-face', 'heart');
  // Hands should remain resting (not covering)
  await expect(pip).toHaveAttribute('data-hands', 'rest');
});

test('password focus → hands cover, shy face', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const pip = page.locator('[data-part="pip"]');
  const password = page.getByRole('textbox', { name: 'Password' });

  // Focus password field
  await password.click();
  await page.waitForTimeout(200);

  // Hands should cover the face
  await expect(pip).toHaveAttribute('data-hands', 'cover');
  // Face should be shy (no heart eyes)
  await expect(pip).toHaveAttribute('data-face', /(idle|blink|shy)/);
});

test('email focus shows heart eyes, hands resting', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const pip = page.locator('[data-part="pip"]');
  const email = page.getByRole('textbox', { name: 'Email' });
  const password = page.getByRole('textbox', { name: 'Password' });

  // Focus password first
  await password.click();
  await page.waitForTimeout(200);
  await expect(pip).toHaveAttribute('data-hands', 'cover');

  // Then focus email — heart eyes appear for the email field
  await email.click();
  await page.waitForTimeout(200);
  await expect(pip).toHaveAttribute('data-face', 'heart');
  await expect(pip).toHaveAttribute('data-hands', 'rest');
});

test('blur both fields → return to idle', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const pip = page.locator('[data-part="pip"]');
  const email = page.getByRole('textbox', { name: 'Email' });
  const password = page.getByRole('textbox', { name: 'Password' });

  // Focus email
  await email.click();
  await page.waitForTimeout(200);
  await expect(pip).toHaveAttribute('data-face', 'heart');

  // Blur email
  await email.blur();
  await page.waitForTimeout(200);
  // Should return to idle (no heart, hands resting)
  await expect(pip).not.toHaveAttribute('data-face', 'heart');
  await expect(pip).toHaveAttribute('data-hands', 'rest');
});

test('password cover persists after focus + small delay', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const pip = page.locator('[data-part="pip"]');
  const password = page.getByRole('textbox', { name: 'Password' });

  await password.click();
  await page.waitForTimeout(300); // After 0.4s look period, hands should cover

  await expect(pip).toHaveAttribute('data-hands', 'cover');
  await expect(pip).toHaveAttribute('data-face', /(idle|blink|shy)/);
});