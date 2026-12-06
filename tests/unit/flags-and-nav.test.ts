import { describe, expect, it } from 'vitest';
import { MERIDIO_FLAGS } from '@/content/flags';
import {
  ACTIVE_SOCIAL_LINKS,
  FOOTER_COLUMNS,
  FOOTER_CONTENT,
  HEADER_PRIMARY_CTA,
  PRIMARY_NAV_ITEMS,
} from '@/content/navigation';

describe('Governance Flags & Approved Navigation Rules', () => {
  it('keeps all unconfirmed capability & deferred integration gates locked false', () => {
    expect(MERIDIO_FLAGS.VIRTUAL_SAMPLING_CONFIRMED).toBe(false);
    expect(MERIDIO_FLAGS.STUDIO_VIDEO_READY).toBe(false);
    expect(MERIDIO_FLAGS.RESOURCES_READY).toBe(false);
    expect(MERIDIO_FLAGS.CONCIERGE_LIVE_ENABLED).toBe(false);
    expect(MERIDIO_FLAGS.ZOHO_LIVE_ENABLED).toBe(false);
    expect(MERIDIO_FLAGS.WHATSAPP_FOLLOWUP_ENABLED).toBe(false);
  });

  it('links pricing directly from the top bar without login links', () => {
    const labels = PRIMARY_NAV_ITEMS.map((item) => item.label);
    expect(labels).toEqual(['Our work', 'Pricing', 'About', 'Resources']);
    expect(PRIMARY_NAV_ITEMS.find((item) => item.id === 'pricing')).toMatchObject({
      href: '/pricing',
    });
    expect(HEADER_PRIMARY_CTA).toEqual({ label: 'Let’s talk', href: '/contact' });

    const allNavText = JSON.stringify({ PRIMARY_NAV_ITEMS, HEADER_PRIMARY_CTA }).toLowerCase();
    expect(allNavText).not.toContain('login');
    expect(allNavText).not.toContain('sign in');
  });

  it('preserves exact footer copy, 4 groups, and separates Become a partner in Company', () => {
    expect(FOOTER_CONTENT.heading).toBe('Let’s give your collection a team.');
    expect(FOOTER_CONTENT.body).toBe(
      'Tell us what you want to make. We’ll talk through how to get there.'
    );
    expect(FOOTER_CONTENT.ctaLabel).toBe('Start the conversation');
    expect(FOOTER_COLUMNS.map((col) => col.heading)).toEqual([
      'Work with us',
      'Explore',
      'Resources',
      'Company',
    ]);

    const companyCol = FOOTER_COLUMNS.find((col) => col.id === 'company');
    expect(companyCol?.links.some((l) => l.href === '/become-a-partner')).toBe(true);
    expect(ACTIVE_SOCIAL_LINKS).toEqual([]);
  });
});
