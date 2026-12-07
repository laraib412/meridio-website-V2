import { expect, test } from '@playwright/test';

test('the studio game starts and can move from solo work to the team', async ({ page }) => {
  await page.goto('/');

  const section = page.locator('#atelier-playground');
  await expect(section).toBeVisible();
  await expect(
    section.getByRole('heading', { name: 'What happens when every task lands on you?' })
  ).toBeVisible();
  const frame = page.frameLocator('iframe[title="Meridio Studio interactive mini-game"]');
  const game = frame.locator('#meridio-game');

  await expect(game).toHaveAttribute('data-state', 'idle');
  await frame.getByRole('button', { name: 'Start my shift' }).click();
  await expect(game).toHaveAttribute('data-state', 'solo');

  // Starting brings the whole game into view just under the sticky header, so the timer stays visible.
  const frameSitsUnderHeader = () =>
    page.evaluate(() => {
      const frameTop = document
        .querySelector('iframe[title="Meridio Studio interactive mini-game"]')!
        .getBoundingClientRect().top;
      const headerBottom = document.querySelector('header')!.getBoundingClientRect().bottom;
      return Math.abs(frameTop - headerBottom) <= 2;
    });
  await expect.poll(frameSitsUnderHeader).toBe(true);

  await frame.getByRole('button', { name: 'Skip to the team' }).click();
  await expect(game).toHaveAttribute('data-state', 'team');

  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  expect(hasOverflow).toBe(false);
});
