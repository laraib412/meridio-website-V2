import AxeBuilder from '@axe-core/playwright';
import { DECORATIVE_CARD_ART } from './a11y';
import { expect, test } from '@playwright/test';

test.describe('Homepage after section removal', () => {
  test('omits retired homepage sections and keeps the page accessible', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#ways-to-work')).toHaveCount(0);
    await expect(page.locator('#studio-concierge')).toHaveCount(0);
    await expect(page.locator('#how-it-works')).toHaveCount(0);
    await expect(page.locator('#connected-work')).toHaveCount(0);
    await expect(
      page.getByText('The stage changes. The services available to you don’t.')
    ).toHaveCount(0);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    const axeResults = await new AxeBuilder({ page })
      .exclude(DECORATIVE_CARD_ART)
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
