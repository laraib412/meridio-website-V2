export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface NavGroupItem {
  readonly id: 'our-work' | 'pricing' | 'about' | 'resources';
  readonly label: string;
  readonly href?: string;
  readonly children?: readonly NavLinkItem[];
}

export interface FooterColumn {
  readonly id: 'work-with-us' | 'explore' | 'resources' | 'company';
  readonly heading: string;
  readonly links: readonly NavLinkItem[];
}

export interface SocialLinkItem {
  readonly label: string;
  readonly href: string;
}

/**
 * Primary navigation: one flat row of pages, each answering one question
 * (proof, price, people and values), plus Resources while it is being written.
 */
export const PRIMARY_NAV_ITEMS: readonly NavGroupItem[] = [
  {
    id: 'our-work',
    label: 'Our work',
    href: '/work',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    href: '/pricing',
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
  },
  {
    id: 'resources',
    label: 'Resources',
    children: [
      {
        label: 'Journal',
        href: '/journal',
        description: 'Market notes, fashion developments and practical insights.',
      },
      {
        label: 'Free resources & tools',
        href: '/resources',
        description: 'Practical guides and working templates as they become available.',
      },
    ],
  },
] as const;

export const HEADER_PRIMARY_CTA: NavLinkItem = {
  label: 'Let’s talk',
  href: '/contact',
} as const;

/**
 * Approved Footer structure and copy (Brief Section 3 — 16 Footer).
 */
export const FOOTER_CONTENT = {
  heading: 'Let’s give your collection a team.',
  body: 'Tell us what you want to make. We’ll talk through how to get there.',
  ctaLabel: 'Start the conversation',
  ctaHref: '/contact',
  legalEntity: 'Meridio Global.',
} as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    id: 'work-with-us',
    heading: 'Work with us',
    links: [
      { label: 'Launch', href: '/pricing#launch' },
      { label: 'Grow', href: '/pricing#grow' },
      { label: 'Scale', href: '/pricing#scale' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    id: 'explore',
    heading: 'Explore',
    links: [
      { label: 'Our work', href: '/work' },
      { label: 'About us', href: '/about' },
      { label: 'Transparency', href: '/about#transparency' },
      { label: 'Sustainability', href: '/about#sustainability' },
    ],
  },
  {
    id: 'resources',
    heading: 'Resources',
    links: [
      { label: 'Journal', href: '/journal' },
      { label: 'Free resources', href: '/resources' },
    ],
  },
  {
    id: 'company',
    heading: 'Company',
    links: [
      { label: 'Become a partner', href: '/become-a-partner' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
] as const;

/**
 * Only show active social accounts once confirmed by Meridio (Asset Register Item #17).
 */
export const ACTIVE_SOCIAL_LINKS: readonly SocialLinkItem[] = [] as const;
