import { expect, test, type Page } from '@playwright/test';

const CONTACT_ENDPOINT = /formsubmit\.co\/ajax\//;

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  return errors;
}

test.describe('page basics', () => {
  test('renders every section without console errors', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Jhonsley Desulma');
    for (const id of ['home', 'about', 'experience', 'projects', 'skills', 'certifications', 'education', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    await expect(page.locator('h2')).toHaveCount(7);
    expect(errors).toEqual([]);
  });

  test('has SEO metadata and structured data', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Jhonsley Desulma/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\//);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-image\.png$/);
    const ld = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(ld ?? '{}').mainEntity.name).toBe('Jhonsley Desulma');
  });

  test('robots, sitemap, OG image and CV are served', async ({ request }) => {
    for (const path of ['/robots.txt', '/sitemap.xml', '/og-image.png', '/favicon.svg']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    const cv = await request.get('/cv/Jhonsley-Desulma-CV.pdf');
    expect(cv.status()).toBe(200);
    expect(cv.headers()['content-type']).toContain('pdf');
  });

  test('all images load and have alt text', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    await page.waitForLoadState('networkidle');
    const result = await page.evaluate(() =>
      [...document.images].map((i) => ({ src: i.src, ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute('alt') })),
    );
    for (const img of result) {
      expect(img.ok, img.src).toBe(true);
      expect(img.alt, img.src).not.toBeNull();
    }
  });

  test('external links open safely in a new tab', async ({ page }) => {
    await page.goto('/');
    const unsafe = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')]
        .filter((a) => a.target !== '_blank' || !a.rel.includes('noopener'))
        .map((a) => a.href),
    );
    expect(unsafe).toEqual([]);
  });

  test('no horizontal overflow at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe('navigation', () => {
  test('desktop nav scrolls to a section and marks it active', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop navigation only');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await nav.getByRole('link', { name: 'Certifications' }).click();
    await expect(page.locator('#certifications')).toBeInViewport();
    await expect(nav.getByRole('link', { name: 'Certifications' })).toHaveAttribute('aria-current', 'location');
    await expect(page).toHaveURL(/#certifications$/);
  });

  test('mobile menu opens, traps focus, closes with Escape and navigates', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile menu only');
    await page.goto('/');
    const toggle = page.locator('button[aria-controls="mobile-menu"]');
    await toggle.click();
    const dialog = page.getByRole('dialog', { name: 'Site navigation' });
    await expect(dialog).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();

    await page.getByRole('button', { name: 'Open menu' }).click();
    await dialog.getByRole('link', { name: 'Projects' }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('#projects')).toBeInViewport();
  });
});

test.describe('theme', () => {
  test('toggles and persists across reloads', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});

test.describe('projects', () => {
  test('filters update the grid', async ({ page }) => {
    await page.goto('/');
    const cards = page.getByTestId('project-card');
    const group = page.getByRole('group', { name: 'Filter projects by category' });
    await expect(cards).toHaveCount(5);

    await group.getByRole('button', { name: /Cybersecurity/ }).click();
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('WebAudit');
    await expect(group.getByRole('button', { name: /Cybersecurity/ })).toHaveAttribute('aria-pressed', 'true');

    await group.getByRole('button', { name: /Artificial Intelligence/ }).click();
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('JuriPredictAI');

    await group.getByRole('button', { name: /Web Development/ }).click();
    await expect(cards).toHaveCount(3);
    await expect(cards.filter({ hasText: 'TransiGo' })).toHaveCount(0);

    await group.getByRole('button', { name: /^All/ }).click();
    await expect(cards).toHaveCount(5);
  });

  test('detail view opens, closes with Escape and supports deep links', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'View details of CIENTO IMMOBILIER' }).click();
    const dialog = page.getByRole('dialog', { name: 'CIENTO IMMOBILIER' });
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/#project\/ciento$/);
    await expect(dialog.getByRole('link', { name: /Live Demo/ })).toHaveAttribute('href', 'https://cientoimmobilier.com/');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    await page.goto('/#project/juripredictai');
    const juri = page.getByRole('dialog', { name: 'JuriPredictAI' });
    await expect(juri).toBeVisible();
    await expect(juri.getByRole('link', { name: /Live Demo/ })).toHaveAttribute('href', 'https://2026-byteforce.vercel.app/');
  });

  test('experience links open the matching project', async ({ page }) => {
    await page.goto('/');
    await page.locator('#experience').getByRole('button', { name: 'View project details' }).first().click();
    await expect(page.getByRole('dialog', { name: 'JuriPredictAI' })).toBeVisible();
  });
});

test.describe('contact form', () => {
  test('shows validation errors and focuses the first invalid field', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('contact-submit').click();
    await expect(page.locator('#name-error')).toBeVisible();
    await expect(page.locator('#email-error')).toBeVisible();
    await expect(page.locator('#name')).toBeFocused();
    await page.locator('#email').fill('not-an-email');
    await page.locator('#email').blur();
    await expect(page.locator('#email-error')).toContainText('valid email');
  });

  async function fillValid(page: Page) {
    await page.locator('#name').fill('Test Recruiter');
    await page.locator('#email').fill('recruiter@example.com');
    await page.locator('#subject').fill('Internship opportunity');
    await page.locator('#message').fill('Hello, I would like to talk about an internship opportunity.');
  }

  test('sends the message and confirms reception', async ({ page }) => {
    let body: Record<string, string> = {};
    await page.route(CONTACT_ENDPOINT, async (route) => {
      body = route.request().postDataJSON();
      await new Promise((r) => setTimeout(r, 300));
      await route.fulfill({ json: { success: 'true', message: 'The form was submitted successfully.' } });
    });
    await page.goto('/');
    await page.waitForTimeout(2600); // anti-spam minimum fill time
    await fillValid(page);
    await page.getByTestId('contact-submit').click();
    await expect(page.getByTestId('contact-submit')).toBeDisabled();
    await expect(page.getByTestId('contact-submit')).toContainText('Sending');
    await expect(page.getByTestId('contact-status')).toContainText('Your message has been received');
    await expect(page.locator('#name')).toHaveValue('');
    expect(body.email).toBe('recruiter@example.com');
    expect(body.subject).toBe('Internship opportunity');
  });

  test('reports a server error with a fallback email link', async ({ page }) => {
    await page.route(CONTACT_ENDPOINT, (route) =>
      route.fulfill({ status: 500, json: { success: 'false', message: 'Service unavailable.' } }),
    );
    await page.goto('/');
    await page.waitForTimeout(2600);
    await fillValid(page);
    await page.getByTestId('contact-submit').click();
    const status = page.getByTestId('contact-status');
    await expect(status).toContainText('Service unavailable.');
    await expect(status.getByRole('link', { name: /@/ })).toHaveAttribute('href', /^mailto:/);
    await expect(page.locator('#name')).toHaveValue('Test Recruiter');
  });

  test('hides the FormSubmit activation notice from visitors', async ({ page }) => {
    await page.route(CONTACT_ENDPOINT, (route) =>
      route.fulfill({
        json: { success: 'false', message: "This form needs Activation. We've sent you an email containing an 'Activate Form' button." },
      }),
    );
    await page.goto('/');
    await page.waitForTimeout(2600);
    await fillValid(page);
    await page.getByTestId('contact-submit').click();
    const status = page.getByTestId('contact-status');
    await expect(status).toContainText('temporarily unavailable');
    await expect(status).not.toContainText('Activation');
    await expect(status.getByRole('link', { name: 'desulmajohnsley@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:desulmajohnsley@gmail.com',
    );
  });

  test('blocks instant (bot-like) submissions without calling the service', async ({ page }) => {
    let called = false;
    await page.route(CONTACT_ENDPOINT, (route) => {
      called = true;
      return route.fulfill({ json: { success: 'true' } });
    });
    await page.goto('/');
    await page.locator('#company-website').evaluate((el: HTMLInputElement) => {
      el.value = 'spam';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForTimeout(2600);
    await fillValid(page);
    await page.getByTestId('contact-submit').click();
    await expect(page.getByTestId('contact-status')).toContainText('could not be verified');
    expect(called).toBe(false);
  });
});

test.describe('assistant & accessibility', () => {
  test('chatbot opens, answers from portfolio data and closes with Escape', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open portfolio assistant' });
    await toggle.click();
    const panel = page.getByRole('dialog', { name: 'Portfolio assistant' });
    await expect(panel).toBeVisible();
    await panel.getByLabel('Ask the assistant').fill('Which certifications?');
    await panel.getByRole('button', { name: 'Send' }).click();
    await expect(panel.getByRole('log')).toContainText('TryHackMe');
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  });

  test('skip link moves focus to main content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('reduced motion shows the role statically', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.hero__role [aria-hidden="true"]')).toHaveText('Computer Science Student');
  });
});
