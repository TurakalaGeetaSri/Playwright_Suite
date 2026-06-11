import { test, expect } from '@playwright/test';

const searchUrl = 'https://www.google.com/search?q=india+news+today';

test.describe('Google Search hyperlink suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(searchUrl);
  });

  test('TC1 - Find all hyperlinks', async ({ page }) => {
    const links = await page.$$eval('a[href]', (anchors: HTMLAnchorElement[]) =>
      anchors.map((anchor: HTMLAnchorElement) => ({
        text: anchor.textContent?.trim() ?? '',
        href: anchor.href,
      }))
    );

    console.log(`Found ${links.length} hyperlinks`);
    links.forEach((link, index) => {
      console.log(`${index + 1}: ${link.href} | text="${link.text}"`);
    });

    expect(links.length).toBeGreaterThan(0);
  });

  test('TC2 - Verify all visible hyperlinks are clickable', async ({ page }) => {
    const linkLocator = page.locator('a[href]');
    const count = await linkLocator.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const link = linkLocator.nth(i);
      const href = await link.getAttribute('href');
      const visible = await link.isVisible();
      const enabled = await link.isEnabled();

      if (!href || href.startsWith('javascript:') || href === '#') {
        continue;
      }

      if (!visible) {
        continue;
      }

      expect(href).toBeTruthy();
      await expect(link).toBeVisible();
      await expect(link).toBeEnabled();
    }
  });
});
