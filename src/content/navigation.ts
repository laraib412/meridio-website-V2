export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface NavGroupItem {
  readonly id: 'pricing' | 'our-work' | 'why-meridio' | 'resources';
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
 * Primary navigation structure. Pricing links to one explanation of the retainer model.
 */
export const PRIMARY_NAV_ITEMS: readonly NavGroupItem[] = [
  {
    id: 'pricing',
    label: 'Pricing',
    href: '/pricing',
  },
  {
    id: 'our-work',
    label: 'Our work',
    href: '/work',
  },
  {
    id: 'why-meridio',
    label: 'Why Meridio',
    children: [
      {
        label: 'How we work',
        href: '/#how-we-do-it',
        description: 'From the first idea to production coordination.',
      },
      {
        label: 'Meet the team',
        href: '/about',
        description: 'Design, merchandising and production in one conversation.',
      },
      {
        label: 'Manufacturing network',
        href: '/manufacturing-network',
        description: 'How we assess production partners.',
      },
    ],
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
      { label: 'Manufacturing network', href: '/manufacturing-network' },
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
