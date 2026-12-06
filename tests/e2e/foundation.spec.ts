import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { DECORATIVE_CARD_ART } from './a11y';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.PHASE2_SCREENSHOT_DIR;

test.describe('Phase 2 Foundation — Visual, Navigation & Accessibility Checks', () => {
  test('renders foundation preview with zero horizontal overflow and zero WCAG AA violations', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'phase2-mobile-full.png' : 'phase2-desktop-full.png'
        ),
        fullPage: true,
      });
    }

    const axeResults = await new AxeBuilder({ page })
      .exclude(DECORATIVE_CARD_ART)
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('desktop dropdown menu opens, displays links, and closes on Escape', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop dropdown check');
    await page.goto('/');

    const resourcesBtn = page.getByRole('button', { name: 'Resources' });
    await resourcesBtn.click();
    await expect(resourcesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(
      page.locator('#nav-panel-resources').getByRole('link', { name: /Journal/i })
    ).toBeVisible();

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'phase2-desktop-dropdown.png'),
      });
    }

    await page.keyboard.press('Escape');
    await expect(resourcesBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('mobile navigation drawer links directly to Pricing and closes cleanly', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile drawer check');
    await page.goto('/');

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const pricingLink = page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Pricing' });
    await expect(pricingLink).toBeVisible();
    await expect(pricingLink).toHaveAttribute('href', '/pricing');

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'phase2-mobile-drawer.png'),
      });
    }

    await page.getByRole('button', { name: 'Close navigation menu' }).click();
    await expect(pricingLink).toBeHidden();
  });

  test('secondary route stubs resolve cleanly with shared layout', async ({ page }) => {
    for (const route of ['/pricing', '/work', '/about', '/contact', '/become-a-partner']) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });
});
