import AxeBuilder from '@axe-core/playwright';
import { DECORATIVE_CARD_ART } from './a11y';
import { expect, test } from '@playwright/test';

test.describe('Homepage after section removal', () => {
  test('keeps the stage cards and removes the four requested blocks', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    await expect(page.locator('#ways-to-work + #resources-preview')).toHaveCount(1);
    await expect(page.locator('#studio-concierge')).toHaveCount(0);
    await expect(page.locator('#how-it-works')).toHaveCount(0);
    await expect(page.locator('#connected-work')).toHaveCount(0);
    await expect(
      page.getByText('The stage changes. The services available to you don’t.')
    ).toHaveCount(0);

    const stages = page.locator('#ways-to-work article');
    await expect(stages).toHaveCount(3);
    await expect(
      page.locator('#ways-to-work').getByRole('link', { name: /Explore Launch/i })
    ).toHaveAttribute('href', '/pricing#launch');

    if (!isMobile) {
      const heights = await stages.evaluateAll((elements) =>
        elements.map((element) => Math.round(element.getBoundingClientRect().height))
      );
      expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(2);
    }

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
