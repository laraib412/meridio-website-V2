import { MERIDIO_FLAGS } from '@/content/flags';

/**
 * Approved Homepage Copy — Phase 3, Batch 3.1 (Sections 01–04).
 *
 * Preserved verbatim from docs/Meridio-Website-Content-and-Design-Brief.md.
 * Do not rewrite, shorten, or embellish visitor-facing copy without approval.
 */

export interface ConceptArtifactItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly stageTag: string;
  readonly width: number;
  readonly height: number;
}

export const STUDIO_CONCEPT_ATTRIBUTION = 'Studio concept — independently developed by Meridio.';

export const HOME_HERO_CONTENT = {
  eyebrow: 'YOUR COLLECTION. OUR TEAM.',
  headlineStem: 'You have a collection in mind. Let’s',
  headlineEmphasis: 'make it happen.',
  headlineFull: 'You have a collection in mind. Let’s make it happen.',
  body: 'Research, design, sampling and production support, with one team keeping it all connected. We can be your first team or work right alongside the one you have.',
  primaryCta: {
    label: 'Tell us what you’re working on',
    href: '/contact',
  },
  secondaryLink: {
    label: 'See how we work',
    href: '/#how-we-do-it',
  },
  heroArtifacts: [
    {
      id: 'coat-sketch',
      src: '/images/concepts/hero-coat-sketch.jpg',
      alt: 'Hand-drawn black ink tailored coat silhouette sketch on warm drafting paper',
      caption: 'Silhouette & proportion sketch',
      stageTag: 'Design',
      width: 1200,
      height: 900,
    },
    {
      id: 'tech-flat',
      src: '/images/concepts/hero-tech-flat.jpg',
      alt: 'Technical flat garment drawings of a structured jacket and trousers with construction lines',
      caption: 'Technical flat & spec callouts',
      stageTag: 'Technical',
      width: 1200,
      height: 900,
    },
    {
      id: 'fabric-swatches',
      src: '/images/concepts/hero-fabric-swatches.jpg',
      alt: 'Tactile linen, wool, charcoal suiting and terracotta textile swatches pinned on cream board',
      caption: 'Fabric & colour direction',
      stageTag: 'Materials',
      width: 1200,
      height: 900,
    },
    {
      id: 'studio-draping',
      src: '/images/concepts/hero-studio-draping.jpg',
      alt: 'Unbleached muslin toile jacket pinned onto a linen tailor dress form in studio daylight',
      caption: 'First toile & fit review',
      stageTag: 'Sampling',
      width: 1200,
      height: 900,
    },
  ] satisfies readonly ConceptArtifactItem[],
  showcaseReel: [
    {
      id: 'range-architecture',
      src: '/images/concepts/showcase-range-architecture.svg',
      alt: 'Studio concept range palette and assortment balance board showing linen, sand, terracotta, umber and deep ink swatches',
      caption: 'Range palette & assortment balance',
      stageTag: 'Direction',
      width: 600,
      height: 400,
    },
    {
      id: 'tech-spec-excerpt',
      src: '/images/concepts/showcase-tech-spec.svg',
      alt: 'Studio concept technical specification excerpt showing garment construction callouts and tolerance notes',
      caption: 'Technical spec & construction callouts',
      stageTag: 'Tech pack',
      width: 600,
      height: 400,
    },
    {
      id: 'sample-fit-review',
      src: '/images/concepts/showcase-fit-review.svg',
      alt: 'Studio concept sample fit review log showing first-sample observations and next-revision adjustments',
      caption: 'Fit review & revision notes',
      stageTag: 'Sampling',
      width: 600,
      height: 400,
    },
    {
      id: 'sourcing-comparison',
      src: '/images/concepts/showcase-sourcing-comparison.svg',
      alt: 'Studio concept redacted supplier quote comparison showing MOQ fit, lead times and compliance checks',
      caption: 'Redacted quote & partner comparison',
      stageTag: 'Sourcing',
      width: 600,
      height: 400,
    },
  ] satisfies readonly ConceptArtifactItem[],
} as const;

export const HOME_DEDICATED_TEAM_CONTENT = {
  eyebrow: 'MEET YOUR EXTENDED TEAM',
  headingStem: 'More hands.',
  headingEmphasis: 'Fewer handovers.',
  headingFull: 'More hands. Fewer handovers.',
  paragraphOne:
    'Your Meridio pod brings designers, merchandising support and a design lead around your collection. They work together, with one lead keeping you in the loop.',
  paragraphTwo:
    'Starting from scratch? We help build the collection with you. Already have a team? We agree where you need support and get to work alongside them.',
  situations: [
    {
      id: 'first-team',
      label: 'First team',
      prompt: 'Starting from scratch?',
      detail: 'We help build the collection with you.',
    },
    {
      id: 'extended-team',
      label: 'Extended team',
      prompt: 'Already have a team?',
      detail: 'We agree where you need support and get to work alongside them.',
    },
  ],
  podRoles: [
    {
      index: '01',
      role: 'Design lead',
      focus: 'One lead keeping creative direction, decisions and updates connected.',
    },
    {
      index: '02',
      role: 'Designers',
      focus: 'Developing range direction, silhouettes, colours, fabrics and garment details.',
    },
    {
      index: '03',
      role: 'Merchandising support',
      focus: 'Keeping specs, sample comments, quotes and supplier follow-up moving.',
    },
  ],
  cta: {
    label: 'Find your way to work with us',
    href: '/#ways-to-work',
  },
} as const;

export const HOME_WORKING_BENEFITS_CONTENT = {
  eyebrow: 'AROUND YOUR COLLECTION',
  headingStem: 'A team that knows what’s',
  headingEmphasis: 'happening next.',
  headingFull: 'A team that knows what’s happening next.',
  body: 'You shouldn’t have to re-explain your brand at every handover. We keep the people, decisions and development work connected.',
  cards: [
    {
      index: '01',
      title: 'People who know your brief',
      description: 'A team shaped around the work, with a lead who stays close to your collection.',
    },
    {
      index: '02',
      title: 'A plan you can follow',
      description:
        'Agreed deliverables, review points and responsibilities. You know what’s happening and where we need your input.',
    },
    {
      index: '03',
      title: 'Costs you can question',
      description:
        'A clear view of the quoted scope and costs, with changes brought back to you for approval.',
    },
    {
      index: '04',
      title: 'Work you can review',
      description:
        'Designs, development files, sample feedback and production updates, as agreed for your collection.',
    },
  ],
  closingLine: 'We agree the team, scope and fees together before work begins.',
} as const;

/**
 * Approved Homepage Copy — Phase 3, Batch 3.2 (Sections 05–08).
 *
 * Preserved verbatim from docs/Meridio-Website-Content-and-Design-Brief.md.
 * Section 05 incorporates the approved Section 9 Market Intelligence headline
 * and subheading pair. Section 07 uses src/content/comparison.ts directly.
 */

export interface ServiceItem {
  readonly id: string;
  readonly anchorId: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly artifactSrc: string;
  readonly artifactAlt: string;
  readonly artifactCaption: string;
  readonly stageTag: string;
}

export const HOME_SERVICES_CONTENT = {
  eyebrow: 'WHAT WE WORK ON',
  headingStem: 'Good ideas need a lot of',
  headingEmphasis: 'good decisions.',
  headingFull: 'Good ideas need a lot of good decisions.',
  body: 'We help you make them, from what belongs in the range to what the factory needs to get it right.',
  marketIntelligenceSpotlight: {
    anchorId: 'service-intelligence',
    eyebrow: 'MARKET INTELLIGENCE & CREATIVE STRATEGY',
    headlineStem: 'A creative point of view.',
    headlineEmphasis: 'A commercial reason behind it.',
    headlineFull: 'A creative point of view. A commercial reason behind it.',
    subheading:
      'We bring market data, competitor analysis and trend forecasting into your collection decisions. What to make, who it’s for, where to price it—and how to give it a reason to be chosen.',
    cardTitle: 'A feel for what’s next. The data to back it.',
    cardBody:
      'We analyse market data and buying patterns to spot emerging trends and forecast where demand is heading. Then we bring that insight into your collection, from the shapes and colours to the price points.',
    artifactSrc: '/images/concepts/service-market-intelligence.svg',
    artifactAlt:
      'Studio concept showing how market buying signals and competitor whitespace inform collection range and price decisions',
    artifactCaption: 'Insight connected to range & price-point decisions',
  },
  services: [
    {
      id: 'collection-design',
      anchorId: 'service-design',
      index: '02',
      title: 'Build the collection',
      description:
        'Shapes, colours, fabrics and details that make sense together. Designs you can review, refine and make your own.',
      artifactSrc: '/images/concepts/hero-fabric-swatches.jpg',
      artifactAlt:
        'Tactile linen, wool, charcoal suiting and terracotta swatches paired for collection direction',
      artifactCaption: 'Shapes, fabrics & colour palette developed together',
      stageTag: 'Design',
    },
    {
      id: 'sample-development',
      anchorId: 'service-sampling',
      index: '03',
      title: 'Work through the sample',
      description:
        'Tech packs, virtual sampling where useful, and physical fit reviews. Turn feedback into clear changes.',
      artifactSrc: '/images/concepts/hero-studio-draping.jpg',
      artifactAlt:
        'Unbleached muslin toile jacket pinned on a linen tailor dress form for physical fit review',
      artifactCaption: 'Tech packs, physical fit reviews & clear revision notes',
      stageTag: 'Sampling',
    },
    {
      id: 'production-fit',
      anchorId: 'service-sourcing',
      index: '04',
      title: 'Find the right production fit',
      description:
        'Compare supplier capability, quotes, quantities and lead times. Bring the options into one clear conversation.',
      artifactSrc: '/images/concepts/showcase-sourcing-comparison.svg',
      artifactAlt:
        'Studio concept redacted supplier comparison weighing MOQ fit, lead times and compliance scope',
      artifactCaption: 'Quotes, quantities, capability & lead times side by side',
      stageTag: 'Sourcing',
    },
    {
      id: 'production-moving',
      anchorId: 'service-production',
      index: '05',
      title: 'Keep production moving',
      description:
        'Track approvals, coordinate quality checks and follow up on delivery. Raise issues while there’s still time to act.',
      artifactSrc: '/images/concepts/service-production-tracker.svg',
      artifactAlt:
        'Studio concept production milestone schedule tracking pre-production approvals, inline checks and dispatch',
      artifactCaption: 'Approvals, quality checks & delivery tracking',
      stageTag: 'Production',
    },
  ] satisfies readonly ServiceItem[],
  processLink: {
    label: 'See the process',
    href: '/#how-we-do-it',
  },
} as const;

export const HOME_STUDIO_WORK_CONTENT = {
  eyebrow: 'INSIDE THE WORK',
  headingStem: 'See what goes into',
  headingEmphasis: 'a collection.',
  headingFull: 'See what goes into a collection.',
  body: 'The research behind a direction. The details inside a tech pack. The changes between the first sample and the next. Here’s a closer look at the work.',
  tiles: [
    {
      id: 'thinking-behind-range',
      caption: 'The thinking behind the range',
      summary:
        'Connecting customer signals, fabric hand-feel, and colour balance into a cohesive seasonal direction.',
      tags: ['Market research', 'Range direction', 'Materials'],
      src: '/images/concepts/hero-fabric-swatches.jpg',
      alt: 'Linen, bouclé wool, cotton twill, charcoal and terracotta fabric swatches arranged for range planning',
      href: '/work',
    },
    {
      id: 'details-make-workable',
      caption: 'The details that make it workable',
      summary:
        'Front and back technical flats, stitch callouts, and construction tolerances prepared for the factory floor.',
      tags: ['Tech pack', 'Construction', 'Spec sheet'],
      src: '/images/concepts/hero-tech-flat.jpg',
      alt: 'Front and back technical flat drawing of a cropped jacket and wide-leg trousers with measurement lines',
      href: '/work',
    },
    {
      id: 'changed-after-fitting',
      caption: 'What changed after the fitting',
      summary:
        'Pinning the first toile, logging shoulder slope and fusing adjustments, and turning fit feedback into exact pattern revisions.',
      tags: ['Physical sample', 'Fit review', 'Revisions'],
      src: '/images/concepts/hero-studio-draping.jpg',
      alt: 'Pinned unbleached muslin toile jacket on a tailor dress form undergoing fit adjustments',
      secondarySrc: '/images/concepts/showcase-fit-review.svg',
      secondaryAlt:
        'Studio concept fit review table logging first-sample observations and next-revision pattern changes',
      href: '/work',
    },
  ],
  cta: {
    label: 'Explore our studio work',
    href: '/work',
  },
} as const;

export const HOME_WORKING_STANDARDS_CONTENT = {
  eyebrow: 'THE DETAILS MATTER',
  headingStem: 'You should know what you’re',
  headingEmphasis: 'saying yes to.',
  headingFull: 'You should know what you’re saying yes to.',
  body: 'Who’s making your collection. What the quote covers. What needs checking. We make room for those conversations from the start.',
  blocks: [
    {
      index: '01',
      title: 'Clear costs',
      description: 'Understand what’s included and approve changes before we proceed.',
    },
    {
      index: '02',
      title: 'Your ideas, protected',
      description:
        'Agree design ownership and confidentiality in writing before development begins.',
    },
    {
      index: '03',
      title: 'Supplier claims, checked',
      description:
        'Review the evidence behind sustainability and compliance claims. Flag gaps as well as strengths.',
    },
    {
      index: '04',
      title: 'Quality, followed through',
      description:
        'Use the approved sample and agreed specifications as the reference for production checks.',
    },
  ],
  link: {
    label: 'How we assess production partners',
    href: '/manufacturing-network',
  },
} as const;

/**
 * Approved Homepage Copy — Phase 3, Batch 3.3 (Sections 09–12).
 *
 * Preserved verbatim from docs/Meridio-Website-Content-and-Design-Brief.md.
 * Section 11 incorporates the approved Section 9 Wider-Team Capabilities block
 * (Decision #3 from Phase 1) and respects STUDIO_VIDEO_READY &
 * VIRTUAL_SAMPLING_CONFIRMED governance flags.
 */

export const HOME_HOW_IT_WORKS_CONTENT = {
  eyebrow: 'HOW IT WORKS',
  headingStem: 'From “here’s the idea” to',
  headingEmphasis: '“here’s the collection.”',
  headingFull: 'From “here’s the idea” to “here’s the collection.”',
  body: 'A clear next step, with room to review the details as we go.',
  entryNote:
    'Already have designs, technical files or samples underway? We can step in at the stage you’re at.',
  steps: [
    {
      index: '01',
      title: '01 — Tell us what you have in mind',
      description:
        'Share your ideas, customer, target price and timing. We work out where you need support.',
      artifactSrc: '/images/concepts/showcase-range-architecture.svg',
      artifactAlt:
        'Studio concept range architecture showing colour direction and assortment balance',
      artifactCaption: 'Brief alignment & range direction',
    },
    {
      index: '02',
      title: '02 — Shape the collection together',
      description:
        'We use market intelligence and trend forecasts to help shape the range, then develop designs and material directions for you to review.',
      artifactSrc: '/images/concepts/hero-coat-sketch.jpg',
      artifactAlt: 'Hand-drawn black ink tailored coat silhouette sketch on warm drafting paper',
      artifactCaption: 'Silhouette & material direction',
    },
    {
      index: '03',
      title: '03 — Get the details right',
      description:
        'Develop the technical files, work through sampling and fit, and review costs before production approval.',
      artifactSrc: '/images/concepts/hero-tech-flat.jpg',
      artifactAlt:
        'Front and back technical flat drawing of a cropped jacket and trousers with construction lines',
      artifactCaption: 'Technical packs, sampling & costing',
    },
    {
      index: '04',
      title: '04 — Keep production on track',
      description:
        'Coordinate with the factory, follow up on checks and track the agreed dispatch plan.',
      artifactSrc: '/images/concepts/service-production-tracker.svg',
      artifactAlt:
        'Studio concept production milestone plan tracking pre-production approvals, inline checks and dispatch',
      artifactCaption: 'Factory checks & dispatch tracking',
    },
  ],
  cta: {
    label: 'Talk us through your collection',
    href: '/contact',
  },
} as const;

export const HOME_CONNECTED_WORK_CONTENT = {
  comparison: {
    eyebrow: 'KEEP THE WORK CONNECTED',
    headingStem: 'Less chasing.',
    headingEmphasis: 'More progress.',
    headingFull: 'Less chasing. More progress.',
    body: 'The decisions still belong to you. The coordination has a home.',
    leftPanel: {
      title: 'When you’re joining every dot',
      points: [
        'Feedback scattered across chats',
        'Different people waiting on each other',
        'Cost changes arriving without context',
        'You chasing the next update',
      ],
    },
    rightPanel: {
      title: 'With your Meridio team',
      points: [
        'Feedback gathered into a clear next step',
        'Design and production talking to each other',
        'Changes explained before approval',
        'One lead keeping the work moving',
      ],
    },
  },
} as const;

export function getWiderTeamCapabilities(
  virtualSamplingConfirmed: boolean = MERIDIO_FLAGS.VIRTUAL_SAMPLING_CONFIRMED
): readonly { readonly stage: string; readonly capability: string }[] {
  return [
    { stage: '01', capability: 'Creative design and creative strategy.' },
    {
      stage: '02',
      capability: 'Market intelligence, competitor analysis, trend analysis and forecasting.',
    },
    { stage: '03', capability: 'Merchandising and technical development.' },
    { stage: '04', capability: 'Pattern development.' },
    {
      stage: '05',
      capability: virtualSamplingConfirmed
        ? 'Graphics and CLO 3D / virtual sampling.'
        : 'Graphics and technical visual presentation.',
    },
    { stage: '06', capability: 'Sourcing, production coordination and operations.' },
  ];
}

export const HOME_TEAM_STUDIO_CONTENT = {
  eyebrow: 'THE PEOPLE IN YOUR CORNER',
  headingStem: 'Meet the team',
  headingEmphasis: 'behind the work.',
  headingFull: 'Meet the team behind the work.',
  paragraphOne:
    'Meridio connects the creative direction with the practical decisions that follow: fabric, fit, construction and sampling.',
  paragraphTwo:
    'Our team brings design, merchandising and production coordination into the same conversation. So your collection keeps its direction as it moves through development.',
  cta: {
    label: 'Get to know us',
    href: '/about',
  },
  widerTeam: {
    heading: 'The thinking behind the collection. The people to bring it to life.',
    body: 'Creative strategy, market intelligence, design and development, connected with the technical and production expertise to carry the idea through.',
    scopeNote:
      'Team composition is shaped around the agreed scope rather than assigning every specialist to every engagement.',
  },
  studioIntro: {
    eyebrow: 'COME INTO THE STUDIO',
    headingStem: 'Here’s what working together',
    headingEmphasis: 'looks like.',
    headingFull: 'Here’s what working together looks like.',
    body: 'Meet the people who will get to know your brand, work through the details and help move your collection forward.',
    videoLabel: 'A hello from Meridio',
    scriptParagraphs: [
      '“You might have a folder full of references. Or a collection already underway and a team that could use a few more hands.',
      'We start by understanding your customer, your price point and what you want to make. Then we bring the right people into the work, from research and design through sampling and production coordination.',
      'You stay involved in the decisions. We keep the details moving between them.”',
    ],
    stillSrc: '/images/concepts/hero-studio-draping.jpg',
    stillAlt:
      'Studio concept photograph of an unbleached muslin toile jacket pinned onto a linen tailor dress form in studio daylight',
    pendingVideoNote: 'Studio introduction film in preparation — real studio craft view shown.',
  },
} as const;

export const HOME_WAYS_TO_WORK_CONTENT = {
  heading: 'Start where you are',
  stages: [
    {
      id: 'launch',
      name: 'Launch',
      headline: 'You have the idea. What comes next?',
      body: 'You’re turning a first range into something real and could use a team to help work out the path.',
      ctaLabel: 'Explore Launch',
      href: '/pricing#launch',
    },
    {
      id: 'grow',
      name: 'Grow',
      headline: 'The brand is moving. Is your team stretched?',
      body: 'You have a direction and people in place, but the work is growing faster than the hours available.',
      ctaLabel: 'Explore Grow',
      href: '/pricing#grow',
    },
    {
      id: 'scale',
      name: 'Scale',
      headline: 'More ranges. More moving parts.',
      body: 'Collections, suppliers and timelines overlap. You need a clearer way to keep decisions and details moving.',
      ctaLabel: 'Explore Scale',
      href: '/pricing#scale',
    },
  ],
  helpPrompt: {
    label: 'Not sure where you fit? Tell us what’s on your plate.',
    href: '/contact',
  },
} as const;
