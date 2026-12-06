import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { DECORATIVE_CARD_ART } from './a11y';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.BATCH31_SCREENSHOT_DIR;

test.describe('Phase 3 Batch 3.1 — Homepage Sections 01–04 E2E & Accessibility', () => {
  test('renders Sections 01–04 cleanly with all images loaded, zero overflow and zero WCAG AA violations', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    // Section 01 — Hero & Visual Showcase
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'You have a collection in mind. Let’s make it happen.',
      })
    ).toBeVisible();
    await expect(
      page.getByText('Studio concept — independently developed by Meridio.').first()
    ).toBeVisible();

    // Section 02 — How We Do It interactive wheel
    const processSection = page.getByLabel('How we do it');
    await expect(processSection.getByRole('button', { name: 'Read the room.' })).toBeVisible();
    await expect(
      processSection.getByRole('button', { name: 'Get it out the door.' })
    ).toBeVisible();

    // Section 03 — Dedicated Team
    await expect(
      page.getByRole('heading', { level: 2, name: 'More hands. Fewer handovers.' })
    ).toBeVisible();

    // The former Working Benefits section is no longer on the homepage.
    await expect(page.locator('#working-benefits')).toHaveCount(0);

    // Scroll through page so lazy images & below-fold MotionReveal settle cleanly
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(450);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(550);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    // Wait for every visible image to decode cleanly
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

    // Ensure zero unintended horizontal overflow
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch31-mobile-full.png' : 'batch31-desktop-full.png'
        ),
        fullPage: true,
      });

      if (!isMobile) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, 'batch31-desktop-hero-above-fold.png'),
        });

        const retailStrip = page.getByRole('region', {
          name: 'Global retail experience reference brands',
        });
        if ((await retailStrip.count()) > 0) {
          await retailStrip.scrollIntoViewIfNeeded();
          await retailStrip.screenshot({
            path: path.join(SCREENSHOT_DIR, 'hero-retail-brands-strip.png'),
          });
        }

        const wheelSection = page.getByLabel('Meridio capabilities');
        await wheelSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await wheelSection.screenshot({
          path: path.join(SCREENSHOT_DIR, 'section02-capabilities-wheel-ring.png'),
        });

        await wheelSection.getByRole('button', { name: 'Collection design' }).click();
        await page.waitForTimeout(650);
        await wheelSection.screenshot({
          path: path.join(SCREENSHOT_DIR, 'section02-capabilities-wheel-drum.png'),
        });
      }
    }

    const axeResults = await new AxeBuilder({ page })
      .exclude(DECORATIVE_CARD_ART)
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('interactive capabilities wheel opens drum mode on selection cleanly', async ({ page }) => {
    await page.goto('/');

    const capabilitySection = page.getByLabel('Meridio capabilities');
    await capabilitySection.scrollIntoViewIfNeeded();

    const wheelRoot = capabilitySection.locator('[data-mode]');
    await expect(wheelRoot).toHaveAttribute('data-mode', 'ring');

    const sourcingBtn = capabilitySection.getByRole('button', { name: 'Sourcing' });
    await sourcingBtn.click();
    await expect(wheelRoot).toHaveAttribute('data-mode', 'drum');
    await expect(sourcingBtn).toHaveAttribute('aria-current', 'true');
  });
});
