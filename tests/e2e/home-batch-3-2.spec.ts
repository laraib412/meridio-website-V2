import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { DECORATIVE_CARD_ART } from './a11y';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.BATCH32_SCREENSHOT_DIR;

test.describe('Homepage section removal and comparison E2E & Accessibility', () => {
  test('removes the three sections before the comparison table with zero page overflow and zero WCAG AA violations', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    // Sections 05–06 have been removed from the homepage.
    await expect(page.locator('#services')).toHaveCount(0);
    await expect(page.locator('#studio-work')).toHaveCount(0);
    await expect(page.locator('#how-we-do-it + #design-in-practice')).toHaveCount(1);
    await expect(page.locator('#design-in-practice + #compare')).toHaveCount(1);
    await expect(page.locator('#compare + #ways-to-work')).toHaveCount(1);
    await expect(page.locator('#ways-to-work + #resources-preview')).toHaveCount(1);
    await expect(page.locator('#dedicated-team')).toHaveCount(0);

    // Section 07 — Locked 10×4 Comparison Table
    const compareSection = page.locator('#compare');
    await expect(
      compareSection.getByRole('heading', { level: 2, name: 'Compare your options' })
    ).toBeVisible();
    await expect(compareSection.getByText('10/10')).toBeVisible();
    await expect(compareSection.getByText('6/10')).toBeVisible();

    if (isMobile) {
      await expect(compareSection.getByText(/Swipe to compare providers/i)).toHaveCount(0);
      const tableRegion = compareSection.getByRole('region');
      const isInternallyScrollable = await tableRegion.evaluate(
        (el) => el.scrollWidth > el.clientWidth
      );
      expect(isInternallyScrollable).toBe(true);
    }

    // Section 08 — Working Standards has been removed.
    await expect(page.locator('#working-standards')).toHaveCount(0);

    // Scroll smoothly through full page so lazy images & below-fold reveals settle
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    for (const fraction of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalHeight * fraction));
      await page.waitForTimeout(350);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    // Verify zero broken visible images across all sections 01–08
    const brokenImageCount = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img')).filter(
        (img) => img.getBoundingClientRect().width > 0 && img.getBoundingClientRect().height > 0
      );
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              })
        )
      );
      return imgs.filter((img) => !img.complete || img.naturalWidth === 0).length;
    });
    expect(brokenImageCount).toBe(0);

    // Zero full-page horizontal overflow (table scrolls strictly inside its container)
    const hasPageHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasPageHorizontalOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch32-mobile-full.png' : 'batch32-desktop-full.png'
        ),
        fullPage: true,
      });

      await page.evaluate(() => {
        const el = document.querySelector('#compare');
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo(0, Math.max(0, top));
        }
      });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch32-mobile-comparison.png' : 'batch32-desktop-comparison.png'
        ),
      });
    }

    const axeResults = await new AxeBuilder({ page })
      .exclude(DECORATIVE_CARD_ART)
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
