import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { DECORATIVE_CARD_ART } from './a11y';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.BATCH34_SCREENSHOT_DIR;

test.describe('Phase 3 Batch 3.4 — Sections 13–15 (Resources, FAQ & Enquiry) E2E', () => {
  test('omits Section 13 while RESOURCES_READY=false, verifies 10-question FAQ, tests 5-field mock Enquiry with zero external requests, and passes axe-core WCAG AA', async ({
    page,
    isMobile,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (!url.startsWith('http://127.0.0.1:3100') && !url.startsWith('data:')) {
        externalRequests.push(url);
      }
    });

    await page.goto('/');

    // Section 13 must be cleanly omitted while RESOURCES_READY === false
    await expect(page.locator('#resources-preview')).toHaveCount(0);

    // Verify exact DOM ordering: #ways-to-work (12) -> #faq (14) -> #enquiry (15) -> footer (16)
    const orderValid = await page.evaluate(() => {
      const s12 = document.querySelector('#ways-to-work');
      const s14 = document.querySelector('#faq');
      const s15 = document.querySelector('#enquiry');
      const footer = document.querySelector('footer');
      if (!s12 || !s14 || !s15 || !footer) return false;
      return (
        Boolean(s12.compareDocumentPosition(s14) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        Boolean(s14.compareDocumentPosition(s15) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        Boolean(s15.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING)
      );
    });
    expect(orderValid).toBe(true);

    // Section 14 — All 10 FAQ accordions present & keyboard operable
    const faqSection = page.locator('#faq');
    await expect(
      faqSection.getByRole('heading', { level: 2, name: 'Let’s clear those up.' })
    ).toBeVisible();
    await expect(faqSection.getByRole('button')).toHaveCount(10);

    const firstFaqBtn = faqSection.getByRole('button', {
      name: 'I’m starting with an idea. Is that enough?',
    });
    await firstFaqBtn.focus();
    await page.keyboard.press('Enter');
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(faqSection.getByText(/Bring the references and thoughts you have/i)).toBeVisible();

    // Capture full-page complete homepage screenshot BEFORE submitting the form
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    for (const fraction of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: 'instant' }),
        Math.round(totalHeight * fraction)
      );
      await page.waitForTimeout(200);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(200);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile
            ? 'batch34-mobile-complete-homepage.png'
            : 'batch34-desktop-complete-homepage.png'
        ),
        fullPage: true,
      });

      await page.evaluate(() => {
        const el = document.querySelector('#enquiry');
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        }
      });
      await page.waitForTimeout(200);
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch34-mobile-enquiry.png' : 'batch34-desktop-enquiry.png'
        ),
      });
    }

    // Section 15 — 5-field Collection Enquiry validation + honest mock submission
    const enquirySection = page.locator('#enquiry');
    await expect(enquirySection.locator('[data-enquiry-mode="mock"]')).toBeVisible();

    // Trigger inline validation first
    await enquirySection.getByRole('button', { name: 'Send my enquiry' }).click();
    await expect(enquirySection.getByText('Please enter your name.')).toBeVisible();

    // Fill valid inputs (leaving optional Brand blank)
    await enquirySection.getByLabel('Your name').fill('Amara Patel');
    await enquirySection.getByLabel('Email address').fill('amara@atelierstudio.co');
    await enquirySection.getByLabel('Growing an existing brand').click();
    await enquirySection
      .getByLabel('What would you like help with?')
      .fill('Looking for technical pack and sampling support for our next seasonal drop.');

    await enquirySection.getByRole('button', { name: 'Send my enquiry' }).click();

    await expect(
      enquirySection.getByRole('heading', { level: 3, name: 'Mock enquiry validated.' })
    ).toBeVisible({ timeout: 5000 });
    await expect(enquirySection.getByText('Your enquiry is in.')).toHaveCount(0);

    if (SCREENSHOT_DIR && !isMobile) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'batch34-desktop-enquiry-mock-success.png'),
      });
    }

    // Confirm zero external Zoho/API calls occurred
    expect(externalRequests).toEqual([]);

    // Confirm zero full-page horizontal overflow
    const hasPageHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasPageHorizontalOverflow).toBe(false);

    // Full WCAG 2.1 A/AA accessibility audit
    const axeResults = await new AxeBuilder({ page })
      .exclude(DECORATIVE_CARD_ART)
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
