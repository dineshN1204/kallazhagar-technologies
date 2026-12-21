# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pip-login.spec.ts >> password cover persists after focus + small delay
- Location: tests\e2e\pip-login.spec.ts:78:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Password' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: "[plugin:vite:oxc] Transform failed with 2 errors: [PARSE_ERROR] Missing catch or finally clause ╭─[ src/lib/render.ts:225:6 ] │ 225 │ } │ │ │ ╰─ │ │ Help: Either unwrap this try block or add catch / finally clause ─────╯ [PARSE_ERROR] Expected a semicolon or an implicit semicolon after a statement, but found none ╭─[ src/lib/render.ts:312:6 ] │ 312 │ } catch { } │ │ │ ╰─ │ │ Help: Try inserting a semicolon here ─────╯"
  - generic [ref=e5]: D:/kallazhagar technologies/src/lib/render.ts
  - generic [ref=e6]: at transformWithOxc (file:///D:/kallazhagar%20technologies/node_modules/vite/dist/node/chunks/node.js:7075:19) at TransformPluginContext.transform (file:///D:/kallazhagar%20technologies/node_modules/vite/dist/node/chunks/node.js:7150:26) at TransformPluginContext.<anonymous> (file:///D:/kallazhagar%20technologies/node_modules/vite/dist/node/chunks/node.js:34659:27) at EnvironmentPluginContainer.transform (file:///D:/kallazhagar%20technologies/node_modules/vite/dist/node/chunks/node.js:8596:51) at async loadAndTransform (file:///D:/kallazhagar%20technologies/node_modules/vite/dist/node/chunks/node.js:19144:26) at async viteTransformMiddleware (file:///D:/kallazhagar%20technologies/node_modules/vite/dist/node/chunks/node.js:19367:20)
  - generic [ref=e7]:
    - text: Click outside, press Esc key, or fix the code to dismiss.You can also disable this overlay by setting
    - code [ref=e8]: server.hmr.overlay
    - text: to
    - code [ref=e9]: "false"
    - text: in
    - code [ref=e10]: vite.config.ts
    - text: .
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('email focus → heart eyes, hands rest', async ({ page }) => {
  4  |   await page.goto('/auth/login', { waitUntil: 'networkidle' });
  5  |   await page.waitForTimeout(500);
  6  |   const pip = page.locator('[data-part="pip"]');
  7  |   const email = page.getByRole('textbox', { name: 'Email' });
  8  | 
  9  |   // Initial state: idle/dotted eyes, hands resting
  10 |   await expect(pip).toHaveAttribute('data-face', /idle|blink/);
  11 |   await expect(pip).toHaveAttribute('data-hands', 'rest');
  12 | 
  13 |   // Focus email field
  14 |   await email.click();
  15 |   await page.waitForTimeout(200);
  16 | 
  17 |   // Heart eyes should appear when email is focused
  18 |   await expect(pip).toHaveAttribute('data-face', 'heart');
  19 |   // Hands should remain resting (not covering)
  20 |   await expect(pip).toHaveAttribute('data-hands', 'rest');
  21 | });
  22 | 
  23 | test('password focus → hands cover, shy face', async ({ page }) => {
  24 |   await page.goto('/auth/login', { waitUntil: 'networkidle' });
  25 |   await page.waitForTimeout(500);
  26 |   const pip = page.locator('[data-part="pip"]');
  27 |   const password = page.getByRole('textbox', { name: 'Password' });
  28 | 
  29 |   // Focus password field
  30 |   await password.click();
  31 |   await page.waitForTimeout(200);
  32 | 
  33 |   // Hands should cover the face
  34 |   await expect(pip).toHaveAttribute('data-hands', 'cover');
  35 |   // Face should be shy (no heart eyes)
  36 |   await expect(pip).toHaveAttribute('data-face', /(idle|blink|shy)/);
  37 | });
  38 | 
  39 | test('email focus shows heart eyes, hands resting', async ({ page }) => {
  40 |   await page.goto('/auth/login', { waitUntil: 'networkidle' });
  41 |   await page.waitForTimeout(500);
  42 |   const pip = page.locator('[data-part="pip"]');
  43 |   const email = page.getByRole('textbox', { name: 'Email' });
  44 |   const password = page.getByRole('textbox', { name: 'Password' });
  45 | 
  46 |   // Focus password first
  47 |   await password.click();
  48 |   await page.waitForTimeout(200);
  49 |   await expect(pip).toHaveAttribute('data-hands', 'cover');
  50 | 
  51 |   // Then focus email — heart eyes appear for the email field
  52 |   await email.click();
  53 |   await page.waitForTimeout(200);
  54 |   await expect(pip).toHaveAttribute('data-face', 'heart');
  55 |   await expect(pip).toHaveAttribute('data-hands', 'rest');
  56 | });
  57 | 
  58 | test('blur both fields → return to idle', async ({ page }) => {
  59 |   await page.goto('/auth/login', { waitUntil: 'networkidle' });
  60 |   await page.waitForTimeout(500);
  61 |   const pip = page.locator('[data-part="pip"]');
  62 |   const email = page.getByRole('textbox', { name: 'Email' });
  63 |   const password = page.getByRole('textbox', { name: 'Password' });
  64 | 
  65 |   // Focus email
  66 |   await email.click();
  67 |   await page.waitForTimeout(200);
  68 |   await expect(pip).toHaveAttribute('data-face', 'heart');
  69 | 
  70 |   // Blur email
  71 |   await email.blur();
  72 |   await page.waitForTimeout(200);
  73 |   // Should return to idle (no heart, hands resting)
  74 |   await expect(pip).not.toHaveAttribute('data-face', 'heart');
  75 |   await expect(pip).toHaveAttribute('data-hands', 'rest');
  76 | });
  77 | 
  78 | test('password cover persists after focus + small delay', async ({ page }) => {
  79 |   await page.goto('/auth/login', { waitUntil: 'networkidle' });
  80 |   await page.waitForTimeout(500);
  81 |   const pip = page.locator('[data-part="pip"]');
  82 |   const password = page.getByRole('textbox', { name: 'Password' });
  83 | 
> 84 |   await password.click();
     |                  ^ Error: locator.click: Test timeout of 30000ms exceeded.
  85 |   await page.waitForTimeout(300); // After 0.4s look period, hands should cover
  86 | 
  87 |   await expect(pip).toHaveAttribute('data-hands', 'cover');
  88 |   await expect(pip).toHaveAttribute('data-face', /(idle|blink|shy)/);
  89 | });
```