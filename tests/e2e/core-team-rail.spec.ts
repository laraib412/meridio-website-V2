import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.LANYARD_SCREENSHOT_DIR;

test.describe('Core Team Lanyard Rail — Meet the Team E2E & Accessibility', () => {
  test('renders all 6 core team badges on the Meet the Team page, flips cleanly, prevents overflow and passes axe-core WCAG AA', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/about');

    const rail = page.locator('#core-team-rail');
    await rail.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    await expect(
      rail.getByRole('heading', {
        level: 2,
        name: 'Every collection passes through six pairs of hands.',
      })
    ).toBeVisible();

    for (const label of [
      'Anshita, Founder & Director of Design',
      'Zain, Tech & Market Intelligence',
      'Laraib, Operations',
      'Chayanika, Creative Brand Strategist',
      'Vinod, Merchandising & Fit Specialist',
      'Sebukta, Legal & Compliance',
    ]) {
      await expect(rail.getByRole('button', { name: label })).toBeAttached();
    }

    if (SCREENSHOT_DIR && !isMobile) {
      await rail.screenshot({
        path: path.join(SCREENSHOT_DIR, 'core-team-lanyard-rail.png'),
      });
    }

    // Flip a badge cleanly via keyboard Enter after focusing
    const anshitaBadge = rail.getByRole('button', {
      name: 'Anshita, Founder & Director of Design',
    });
    await anshitaBadge.focus();
    await page.keyboard.press('Enter');
    await expect(anshitaBadge).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(550);

    if (SCREENSHOT_DIR && !isMobile) {
      await rail.screenshot({
        path: path.join(SCREENSHOT_DIR, 'core-team-lanyard-flipped.png'),
      });
    }

    // Escape turns it back
    await page.keyboard.press('Escape');
    await expect(anshitaBadge).toHaveAttribute('aria-pressed', 'false');

    // Verify zero horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);

    // Run axe-core WCAG 2.1 A/AA check scoped to the lanyard rail
    const axeResults = await new AxeBuilder({ page })
      .include('#core-team-rail')
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
