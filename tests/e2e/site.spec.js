const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const POSTS = ['what-actually-happens-in-a-first-session', 'small-resets-for-a-working-day', 'talking-to-someone-about-starting-therapy'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders organic hero, assure strip, help cards, path, therapists, quote, and resources', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText("You don't have to sort it out");
  await expect(page.locator('.md-assure div')).toHaveCount(4);
  await expect(page.locator('.help-card')).toHaveCount(6);
  await expect(page.locator('.path-grid li')).toHaveCount(3);
  await expect(page.locator('.therapist-card')).toHaveCount(3);
  await expect(page.locator('.resource-teaser')).toHaveCount(2);
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('therapist match updates recommendation for burnout and online', async ({ page }) => {
  await page.goto('/pages/therapists.html');
  await expect(page.locator('#match-name')).toHaveText('Dr Leila Haddad');
  await expect(page.locator('[data-therapist="leila-haddad"]')).toHaveClass(/is-match/);
  await expect(page.locator('[data-therapist="leila-haddad"] [data-match-badge]')).toBeVisible();
  await page.locator('input[name="focus"][value="Burnout"]').check();
  await page.locator('input[name="format"][value="Online"]').check();
  await expect(page.locator('#match-name')).toHaveText('Dr Leila Haddad');
  await expect(page.locator('#match-reason')).toContainText('online sessions');
  await expect(page.locator('#match-book')).toHaveAttribute('href', 'pages/book.html?therapist=leila-haddad');
  await expect(page.locator('#match-status')).toContainText('Burnout / Online');
  await expect(page.locator('.therapist-profile.is-match')).toHaveCount(1);
});

test('therapist match respects format availability for relationships in person', async ({ page }) => {
  await page.goto('/pages/therapists.html');
  await page.locator('input[name="focus"][value="Relationships"]').check();
  await page.locator('input[name="format"][value="In person"]').check();
  await expect(page.locator('#match-name')).toHaveText('Anika Shah');
  await expect(page.locator('[data-therapist="anika-shah"]')).toHaveClass(/is-match/);
  await expect(page.locator('[data-therapist="anika-shah"] [data-match-badge]')).toBeVisible();
  await expect(page.locator('#match-book')).toContainText('Anika');
  await expect(page.locator('#match-book')).toHaveAttribute('href', 'pages/book.html?therapist=anika-shah');
});

test('booking summary updates for therapist, session, format, date, and time', async ({ page }) => {
  await page.goto('/pages/book.html');
  await expect(page.locator('#sum-therapist')).toHaveText('First available therapist');
  await expect(page.locator('#sum-session')).toHaveText('Intro call / 20 min');
  await expect(page.locator('#sum-fee')).toHaveText('Free');
  await page.locator('#book-therapist').selectOption('anika-shah');
  await page.locator('#book-session').selectOption('individual');
  await page.locator('input[name="meet"][value="In person"]').check();
  await page.locator('#book-date').selectOption('Mon 4 Jan');
  await page.locator('input[name="time"][value="18:00"]').check();
  await expect(page.locator('#sum-therapist')).toHaveText('Anika Shah');
  await expect(page.locator('#sum-session')).toHaveText('Individual counselling / 50 min');
  await expect(page.locator('#sum-when')).toHaveText('Mon 4 Jan / 18:00');
  await expect(page.locator('#sum-format')).toHaveText('In person');
  await expect(page.locator('#sum-fee')).toHaveText('$85');
});

test('booking validates and persists confirmation after reload', async ({ page }) => {
  await page.goto('/pages/book.html');
  await page.locator('.book-summary button[type="submit"]').click();
  await expect(page.locator('#book-result')).toBeHidden();
  await expect(page.locator('#book-status')).toContainText('name and a valid email');
  await page.locator('#book-therapist').selectOption('tomas-reed');
  await page.locator('#book-session').selectOption('couples');
  await page.locator('#book-name').fill('Sara Lane');
  await page.locator('#book-email').fill('sara@example.com');
  await page.locator('.book-summary button[type="submit"]').click();
  await expect(page.locator('#book-result')).toBeVisible();
  await expect(page.locator('#book-result')).toContainText('Sara Lane');
  await expect(page.locator('#book-result')).toContainText('Tomas Reed');
  await expect(page.locator('#book-result')).toContainText('Couples counselling');
  await expect(page.locator('#book-result')).toContainText('$130');
  await expect(page.locator('#book-result')).toContainText('MD-2026-');
  await page.reload();
  await expect(page.locator('#book-result')).toBeVisible();
  await expect(page.locator('#book-result')).toContainText('Sara Lane');
});

test('therapist query parameter preselects the booking therapist', async ({ page }) => {
  await page.goto('/pages/book.html?therapist=owen-pryce');
  await expect(page.locator('#book-therapist')).toHaveValue('owen-pryce');
  await expect(page.locator('#sum-therapist')).toHaveText('Owen Pryce');
  await page.goto('/pages/therapists.html');
  await expect(page.locator('[data-therapist="owen-pryce"] a.btn')).toHaveAttribute('href', 'pages/book.html?therapist=owen-pryce');
});

test('services page lists four sessions, fee facts, and FAQ accordion toggles', async ({ page }) => {
  await page.goto('/pages/services.html');
  await expect(page.locator('.session-card')).toHaveCount(4);
  await expect(page.locator('.fee-facts div')).toHaveCount(5);
  const first = page.locator('[data-md-faq="0"]');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#md-faq-a-0')).toBeHidden();
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#md-faq-a-0')).toBeVisible();
  await expect(page.locator('#md-faq-a-0')).toContainText('reduced-fee places');
  await page.locator('[data-md-faq="1"]').click();
  await expect(page.locator('#md-faq-a-1')).toBeVisible();
});

test('resources index and article render complete content', async ({ page }) => {
  await page.goto('/pages/resources.html');
  await expect(page.locator('.resource-row')).toHaveCount(3);
  await page.goto('/pages/resources/what-actually-happens-in-a-first-session.html');
  await expect(page.locator('h1')).toHaveText('What actually happens in a first counselling session');
  await expect(page.locator('.article-prose p')).toHaveCount(2);
  await expect(page.locator('.article-prose blockquote')).toBeVisible();
  await expect(page.locator('.article-aside a.btn')).toHaveAttribute('href', 'pages/book.html');
  await imagesLoaded(page);
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/therapists.html', 'pages/services.html', 'pages/book.html', 'pages/resources.html', ...POSTS.map((slug) => `pages/resources/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(80000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/therapists.html', '/pages/services.html', '/pages/book.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/therapists.html', '/pages/services.html', '/pages/book.html', '/pages/resources.html', '/pages/resources/small-resets-for-a-working-day.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/services.html');
  await page.locator('[data-md-faq="0"]').click();
  let results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe faq open: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  await page.goto('/pages/book.html');
  await page.locator('#book-name').fill('Sara Lane');
  await page.locator('#book-email').fill('sara@example.com');
  await page.locator('.book-summary button[type="submit"]').click();
  results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe booking confirmation: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
