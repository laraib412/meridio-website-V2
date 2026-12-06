import { MERIDIO_FLAGS } from '@/content/flags';
import type {
  ConciergeDeepLink,
  ConciergePageConfig,
  ConciergePageContextKey,
} from '@/lib/concierge/types';

/**
 * Approved Meridio Knowledge Bundle for the Embedded AI Concierge.
 *
 * Grounded exclusively in docs/Meridio-Website-Content-and-Design-Brief.md.
 * - Never invents pricing bands, client names, testimonials, certifications,
 *   or unconfirmed capabilities.
 * - Never claims an enquiry has been submitted through chat.
 * - Keeps production geography open.
 */

export const CONCIERGE_DISCLOSURE = {
  simulationBadge: 'Simulated studio preview',
  footerNote:
    'Simulated studio preview (mock responses only — live AI connects in Phase 7). Grounded in Meridio’s approved services. No enquiry is submitted here.',
} as const;

export const CONCIERGE_PAGE_CONFIGS: Record<ConciergePageContextKey, ConciergePageConfig> = {
  home: {
    contextKey: 'home',
    eyebrow: 'STUDIO CONCIERGE',
    headingStem: 'Ask about',
    headingEmphasis: 'your collection.',
    subtitle:
      'Explore how Meridio works, which stage fits your brand, or what goes into collection development.',
    placeholder: 'Ask about starting a collection, working alongside your team, or our process…',
    starterPrompts: [
      'I’m planning my first collection — where do we start?',
      'We already have a design team — how do you fit in?',
      'How does market intelligence inform a range?',
      'How much does it cost to work with Meridio?',
    ],
  },
  launch: {
    contextKey: 'launch',
    eyebrow: 'STUDIO CONCIERGE · LAUNCH',
    headingStem: 'Questions about your',
    headingEmphasis: 'first collection?',
    subtitle:
      'Ask how we turn early references into a range plan, technical files, samples and a production plan.',
    placeholder: 'Ask about starting from an idea, sampling, or design ownership…',
    starterPrompts: [
      'I only have references and an idea — is that enough?',
      'What happens during sample reviews?',
      'Who owns the designs once we start?',
    ],
  },
  grow: {
    contextKey: 'grow',
    eyebrow: 'STUDIO CONCIERGE · GROW',
    headingStem: 'Questions about extending',
    headingEmphasis: 'your team?',
    subtitle:
      'Ask how Meridio shares design, technical development and supplier follow-up alongside your existing team.',
    placeholder: 'Ask about collaborating mid-collection or working with your factory…',
    starterPrompts: [
      'Do we need to start from the beginning?',
      'Can you work with our existing factory?',
      'How do your designers fit alongside our internal team?',
    ],
  },
  scale: {
    contextKey: 'scale',
    eyebrow: 'STUDIO CONCIERGE · SCALE',
    headingStem: 'Questions about coordinating',
    headingEmphasis: 'more collections?',
    subtitle:
      'Ask how one lead keeps overlapping collections, suppliers, quality checks and dispatch plans aligned.',
    placeholder: 'Ask about multi-collection planning, quality checks, or supplier coordination…',
    starterPrompts: [
      'How do you keep overlapping collections on track?',
      'How are quality checks and delivery risks handled?',
      'How does Meridio compare to using a sourcing agent?',
    ],
  },
};

export interface ConciergeKnowledgeTopic {
  readonly id: string;
  readonly keywords: readonly string[];
  readonly answer: string;
  readonly followUps: readonly string[];
  readonly deepLink?: ConciergeDeepLink;
}

export function getConciergeKnowledgeTopics(
  virtualSamplingConfirmed: boolean = MERIDIO_FLAGS.VIRTUAL_SAMPLING_CONFIRMED
): readonly ConciergeKnowledgeTopic[] {
  return [
    {
      id: 'launch-first-collection',
      keywords: [
        'first collection',
        'launch',
        'starting from scratch',
        'just an idea',
        'references',
        'enough',
        'where do we start',
      ],
      answer:
        'Starting with references and an idea is enough. Under Launch, we begin by working through your customer, target price and the pieces you want to make to turn that into a workable brief.\n\nFrom there we build the direction using market data and trend forecasts, develop styles and technical files, review physical samples and revisions, and prepare supplier options and a coordinated production plan.',
      followUps: ['How much does it cost?', 'Who owns the designs?'],
      deepLink: { label: 'Explore Launch', href: '/pricing#launch' },
    },
    {
      id: 'grow-existing-team',
      keywords: [
        'existing team',
        'design team',
        'grow',
        'fit in',
        'alongside',
        'stretched',
        'mid-collection',
        'from the beginning',
      ],
      answer:
        'You do not need to start from the beginning or hand over your creative direction. Under Grow, we review what is already in place—your brand direction, existing files, samples and where your team is stretched—and agree responsibilities on both sides.\n\nYou keep your creative direction and approval process while our pod shares the workload across research, design, technical files, sampling and supplier follow-up.',
      followUps: ['Can you work with our existing factory?', 'What happens after I enquire?'],
      deepLink: { label: 'Explore Grow', href: '/pricing#grow' },
    },
    {
      id: 'scale-multi-collection',
      keywords: [
        'scale',
        'multiple collections',
        'more collections',
        'overlapping',
        'deadlines',
        'moving parts',
        'calendar',
      ],
      answer:
        'When styles, suppliers and deadlines overlap, coordination becomes a job of its own. Under Scale, we map the collections underway, who owns each decision, and where handovers or approvals are slowing work down.\n\nOne lead helps keep development files, sample approval records, supplier communication, quality follow-up and dispatch tracking connected across your collections.',
      followUps: ['How do you approach quality checks?', 'How does Meridio compare to an agent?'],
      deepLink: { label: 'Explore Scale', href: '/pricing#scale' },
    },
    {
      id: 'market-intelligence',
      keywords: [
        'market intelligence',
        'competitor',
        'trend',
        'trend forecast',
        'forecasting',
        'research',
        'buying pattern',
        'range',
      ],
      answer:
        'Market intelligence at Meridio means analysing market data, buying patterns, competitor positioning and emerging trends, then translating those insights into practical collection decisions—shapes, colours, fabric direction and price points.\n\nWe use research to give your collection a clear commercial reason behind its creative point of view, without implying forecasts guarantee sales.',
      followUps: ['What does the 4-step process look like?', 'Explore Launch for a first range'],
      deepLink: { label: 'See how we do it', href: '/#how-we-do-it' },
    },
    {
      id: 'virtual-sampling',
      keywords: ['virtual sampling', 'clo 3d', '3d', 'digital sample'],
      answer: virtualSamplingConfirmed
        ? 'Where it helps the project, we use virtual samples to review proportions and design details before further physical development. Physical samples still matter for fabric feel, construction and fit approval.'
        : 'Where appropriate for a brief, virtual sampling is discussed alongside physical development to review proportions and design details—however, physical samples always remain essential for fabric hand-feel, construction and fit approval. We confirm exact sampling methods during your consultation.',
      followUps: ['What happens during sample reviews?', 'What happens after I enquire?'],
      deepLink: { label: 'Start a collection enquiry', href: '/contact' },
    },
    {
      id: 'sampling-and-tech-packs',
      keywords: ['sample', 'fit review', 'tech pack', 'pattern', 'revision', 'prototype'],
      answer:
        'Technical development and sampling turn approved designs into factory-ready specifications. We prepare tech packs, work through physical fit reviews, log construction and measurement observations, and turn feedback into clear revisions before production approval.',
      followUps: ['How do you handle quality checks?', 'Who owns the designs?'],
      deepLink: { label: 'Explore our studio work', href: '/work' },
    },
    {
      id: 'existing-factory-and-sourcing',
      keywords: [
        'factory',
        'existing factory',
        'supplier',
        'sourcing',
        'manufacturing',
        'country',
        'where do you produce',
        'production',
      ],
      answer:
        'We can discuss working with your existing factory after reviewing your brief, the factory’s capabilities and how responsibilities would be shared. When sourcing new partners, we compare capability, quotes, quantities, lead times and compliance evidence rather than looking at price alone.\n\nWe keep production geography open and discuss suitable locations once we understand your collection brief.',
      followUps: ['How do you check sustainability claims?', 'How are quality checks handled?'],
      deepLink: { label: 'How we work with you', href: '/about#transparency' },
    },
    {
      id: 'comparison-and-agent',
      keywords: [
        'compare',
        'sourcing agent',
        'freelancer',
        'manufacturer',
        'difference',
        'why meridio',
      ],
      answer:
        'Manufacturers quote and check their own work, sourcing agents focus on the factory side while leaving design and handover to you, and separate freelancers often leave you managing every handover yourself.\n\nMeridio brings research, design, technical development, sampling, sourcing and production coordination together with one lead managing handovers from design to dispatch.',
      followUps: ['How does Meridio keep work connected?', 'What happens after I enquire?'],
      deepLink: { label: 'View the comparison table', href: '/#compare' },
    },
    {
      id: 'pricing-and-cost',
      keywords: [
        'cost',
        'price',
        'pricing',
        'fee',
        'fees',
        'budget',
        'how much',
        'package',
        'tier',
      ],
      answer:
        'Meridio does not publish fixed fee bands or rigid package tiers. Cost depends on the number of styles, development work, sampling needs and the level of ongoing support you need.\n\nWe talk through your brief first and send a clear proposal setting out the scope, fees and any separate costs—with any changes brought back to you for approval before proceeding.',
      followUps: ['How long does development take?', 'What happens after I enquire?'],
      deepLink: { label: 'How pricing works', href: '/pricing' },
    },
    {
      id: 'timeline-and-duration',
      keywords: ['how long', 'timeline', 'weeks', 'months', 'lead time', 'fast', 'deadline'],
      answer:
        'Development timing depends on your styles, materials, number of sample rounds and production requirements. Rather than giving a generic estimate, we build a practical timeline around your brief and talk openly about what could affect dates.',
      followUps: ['How much does it cost?', 'What happens after I enquire?'],
      deepLink: { label: 'Start a collection enquiry', href: '/contact' },
    },
    {
      id: 'ip-and-confidentiality',
      keywords: [
        'own',
        'ownership',
        'ip',
        'intellectual property',
        'confidential',
        'nda',
        'protect',
      ],
      answer:
        'Design ownership, file handover and confidentiality are agreed in writing before development begins. We also identify any third-party materials or licences involved so you know exactly what you are saying yes to.',
      followUps: ['How do you approach sustainability?', 'What happens after I enquire?'],
      deepLink: { label: 'Talk through the terms', href: '/contact' },
    },
    {
      id: 'sustainability-and-quality',
      keywords: ['sustainability', 'sustainable', 'compliance', 'certif', 'audit', 'quality', 'qc'],
      answer:
        'We look at material options and review the evidence behind supplier sustainability and compliance claims—explaining what has been checked, what remains unverified, and the trade-offs involved.\n\nFor quality, we use the approved sample and agreed specifications as the reference for production checks and follow up early on delivery risks.',
      followUps: ['How do you assess production partners?', 'What happens after I enquire?'],
      deepLink: { label: 'Our approach to sustainability', href: '/about#sustainability' },
    },
    {
      id: 'process-and-enquiry',
      keywords: [
        'process',
        'how it works',
        'enquire',
        'enquiry',
        'next step',
        'submit',
        'contact',
        'book',
      ],
      answer:
        'After you submit the collection enquiry form, we review what you have shared, discuss your needs by email and outline a suitable scope so you can ask questions before deciding whether to move ahead.\n\nPlease note that messages in this Studio Concierge are for guidance only and do not submit an enquiry.',
      followUps: ['I’m planning my first collection', 'We already have a design team'],
      deepLink: { label: 'Go to collection enquiry', href: '/contact' },
    },
    {
      id: 'unsupported-clients-proof',
      keywords: [
        'client',
        'clients',
        'brand list',
        'testimonial',
        'case study',
        'who have you worked',
      ],
      answer:
        'We do not share confidential client relationships, invented testimonials or unverified metrics here. Instead, we show how we work through studio development artefacts—range direction, technical packs, fit reviews and sourcing comparisons—and walk through relevant capabilities directly during consultation.',
      followUps: ['What does the 4-step process look like?', 'What happens after I enquire?'],
      deepLink: { label: 'Explore our studio work', href: '/work' },
    },
  ];
}

export const CONCIERGE_FALLBACK_RESPONSE = {
  text: 'I don’t have a verified detail on that specific question—and I won’t guess or invent pricing, client names or operational commitments.\n\nIf you share a little about your collection through our enquiry form, the Meridio team will review it and come back to you directly by email. (Nothing entered in this chat submits an enquiry.)',
  followUps: [
    'I’m planning my first collection — where do we start?',
    'We already have a design team — how do you fit in?',
  ],
  deepLink: { label: 'Start a collection enquiry', href: '/contact' },
} as const;
