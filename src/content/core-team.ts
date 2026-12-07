import type { LanyardMember } from '@/components/ui/team-lanyard-rail';

/**
 * Six core Meridio team members displayed on the interactive Team Lanyard Rail
 * above the homepage footer.
 *
 * Add real portrait paths (e.g. `image: '/images/team/anshita.jpg'`) once studio
 * photography is ready; without `image`, each badge renders an editorial atelier
 * monogram emblem cleanly without fabricated stock headshots.
 */
export const MERIDIO_CORE_TEAM: LanyardMember[] = [
  {
    id: 'anshita',
    name: 'Anshita',
    role: 'Founder & Director of Design',
    team: 'Meridio · Design',
    tone: 1,
    drop: 4,
    bio: 'Leads creative vision, range direction and design standards across collections.',
    tags: ['Creative direction', 'Design lead'],
    links: [{ label: 'Start a brief', href: '#enquiry' }],
  },
  {
    id: 'zain',
    name: 'Zain',
    role: 'Tech & Market Intelligence',
    team: 'Meridio · Intelligence',
    tone: 2,
    drop: 18,
    bio: 'Turns market signals, buying data and tech systems into clear range decisions.',
    tags: ['Market signals', 'Tech systems'],
    links: [{ label: 'Start a brief', href: '#enquiry' }],
  },
  {
    id: 'laraib',
    name: 'Laraib',
    role: 'Operations',
    team: 'Meridio · Operations',
    tone: 3,
    drop: 8,
    bio: 'Keeps schedules, supplier handovers, sampling and production moving on track.',
    tags: ['Production flow', 'Delivery'],
    links: [{ label: 'Start a brief', href: '#enquiry' }],
  },
  {
    id: 'chayanika',
    name: 'Chayanika',
    role: 'Creative Brand Strategist',
    team: 'Meridio · Strategy',
    tone: 4,
    drop: 20,
    bio: 'Shapes brand positioning, customer focus and commercial collection strategy.',
    tags: ['Brand strategy', 'Positioning'],
    links: [{ label: 'Start a brief', href: '#enquiry' }],
  },
  {
    id: 'vinod',
    name: 'Vinod',
    role: 'Merchandising & Fit Specialist',
    team: 'Meridio · Product',
    tone: 5,
    drop: 6,
    bio: 'Works across assortment decisions, product fit and sample feedback.',
    tags: ['Merchandising', 'Fit review'],
    links: [{ label: 'Start a brief', href: '#enquiry' }],
  },
  {
    id: 'sebukta',
    name: 'Sebukta',
    role: 'Legal & Compliance',
    team: 'Meridio · Compliance',
    tone: 2,
    drop: 15,
    bio: 'Safeguards design ownership, written NDAs and supplier compliance evidence.',
    tags: ['IP & NDA', 'Compliance'],
    links: [{ label: 'Start a brief', href: '#enquiry' }],
  },
];

export const CORE_TEAM_RAIL_COPY = {
  eyebrow: 'ABOUT MERIDIO · SIX CORE LEADS',
  heading: 'The people behind your collection.',
  caption: 'Brush along the rail to swing a badge, pull it down on its reel, or click to flip it.',
  ctaLabel: 'Talk with the team',
  ctaHref: '#enquiry',
} as const;
