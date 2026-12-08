/**
 * Pricing page copy: made to measure. Same voice as the house rules on Why us: short, plain,
 * a little offhand. The page answers "how much?" honestly: there are no published fee bands
 * (see the content brief), so it shows what the fee is cut from, what every stage gets, and
 * how quickly you get your number. Launch, Grow and Scale get equal weight: starting points,
 * not a ladder, no "best value", nothing crossed out.
 */

import type { EnquiryStageValue } from './enquiry';

export const PRICING_OPENING = {
  /** The full stop is drawn: the light from the logo, as on Why us. */
  heading: 'Made to measure',
  lead: 'Your fee is cut to your brief, not pulled off a rack.',
  body: 'Tell us where you are. We’ll take the measurements, and you’ll see the number in writing before anything starts.',
} as const;

export const PRICING_DOORS = {
  label: 'Where are you right now?',
  note: 'Somewhere in between? That’s normal. They’re starting points, not tiers.',
  noteLink: { label: 'Tell us what’s on your plate', href: '#enquiry' },
} as const;

export interface StageCopy {
  readonly id: EnquiryStageValue;
  readonly name: string;
  /** The door: the question a founder would recognise. */
  readonly question: string;
  readonly door: string;
  /** The section heading: the name, then the promise. */
  readonly heading: string;
  readonly body: string;
  /** The stage's colour, lit from above: [top, bottom]. */
  readonly colour: readonly [string, string];
  readonly steps: readonly { readonly title: string; readonly detail: string }[];
  readonly scope: readonly string[];
  readonly meaning: string;
  readonly cta: string;
}

export const STAGE_LABELS = {
  steps: 'How it goes',
  scope: 'What your scope can include',
} as const;

export const STAGE_LAUNCH = {
  id: 'launch',
  name: 'Launch',
  question: 'Making your first collection?',
  door: 'Bring the idea. We’ll get it to something you can hold.',
  heading: 'Launch. From an idea to something you can hold.',
  body: 'For your first collection. References, a few sketches or just a clear picture of your customer is enough to start. We turn it into a brief, samples and a plan for making it, and walk you through every decision you haven’t met yet.',
  colour: ['#3f8a63', '#24573c'],
  steps: [
    {
      title: 'Build the direction',
      detail: 'Your customer, your target price, and data on what they’re buying.',
    },
    {
      title: 'Develop the styles',
      detail: 'Designs, tech packs and fabric and trim choices.',
    },
    {
      title: 'Review the samples',
      detail: 'Fit, construction, revisions, and what each change costs.',
    },
    {
      title: 'Get ready to make it',
      detail: 'Supplier options, approvals and a production plan.',
    },
  ],
  scope: [
    'Collection plan',
    'Design files',
    'Fabric and trims',
    'Tech packs',
    'Sample reviews',
    'Supplier comparisons',
    'Production coordination',
  ],
  meaning:
    'People beside you for the decisions you haven’t made before, and a clear view of what needs approving next.',
  cta: 'Talk to us about Launch',
} as const satisfies StageCopy;

export const STAGE_GROW = {
  id: 'grow',
  name: 'Grow',
  question: 'Selling, but short on hands?',
  door: 'Keep your direction. Add the hands you’re missing.',
  heading: 'Grow. More hands, same brand.',
  body: 'For brands already selling. You keep the creative direction and the final say. We take on the development, the sampling and the supplier follow-up that eat your week.',
  colour: ['#5b74c4', '#2f4386'],
  steps: [
    {
      title: 'Learn how you work',
      detail: 'Your brand, your files, your fit standards and who signs off what.',
    },
    {
      title: 'Share the load',
      detail: 'Research, design or development, around your priorities.',
    },
    {
      title: 'Keep feedback in one place',
      detail: 'Samples, revisions and supplier questions, reviewed together.',
    },
    {
      title: 'Carry it forward',
      detail: 'Everything approved is kept ready for the next collection.',
    },
  ],
  scope: [
    'Market data and forecasts',
    'Range development',
    'Tech packs',
    'Sample reviews',
    'Sourcing and costing',
    'Production follow-up',
  ],
  meaning:
    'Your team gets more room to create, and you stop explaining the same brief to five people.',
  cta: 'Talk to us about Grow',
} as const satisfies StageCopy;

export const STAGE_SCALE = {
  id: 'scale',
  name: 'Scale',
  question: 'Too many timelines to juggle?',
  door: 'More collections, one clear view of all of them.',
  heading: 'Scale. Every collection, one clear view.',
  body: 'For brands running several ranges at once. When styles, suppliers and deadlines overlap, keeping them in step is a job of its own. One lead takes it on, and only brings you what needs you.',
  colour: ['#f17a4f', '#c9431e'],
  steps: [
    {
      title: 'Map the workload',
      detail: 'Collections, dependencies, review points and dates.',
    },
    {
      title: 'Coordinate development',
      detail: 'Design files, sample reviews and revisions, across every range.',
    },
    {
      title: 'Line up production',
      detail: 'Supplier updates, costing and quality requirements.',
    },
    {
      title: 'Track the moving parts',
      detail: 'Progress, delivery risks, and the decisions waiting on you.',
    },
  ],
  scope: [
    'Collection calendars',
    'Development files',
    'Supplier comparisons',
    'Sample approval records',
    'Quality follow-up',
    'Dispatch tracking',
  ],
  meaning: 'You see where everything stands, and you only hear about what needs a decision.',
  cta: 'Talk to us about Scale',
} as const satisfies StageCopy;

export const STAGES = [STAGE_LAUNCH, STAGE_GROW, STAGE_SCALE] as const;

/* ── The three stage pieces ──────────────────────────────────────────────────────────────── */

/** Launch: factory words, translated. Tap a card, or flip them all. */
export const LAUNCH_JARGON = {
  title: 'You don’t need to speak factory.',
  modes: { factory: 'Factory', plain: 'Plain English' },
  switchLabel: 'Show factory words or plain English',
  words: [
    { word: 'MOQ', plain: 'The smallest order a factory will take. Usually more than you’d like.' },
    {
      word: 'Tech pack',
      plain: 'The instructions for your garment. Every measurement, fabric and stitch.',
    },
    { word: 'Lab dip', plain: 'A swatch dyed to test your colour before the fabric is made.' },
    { word: 'Fit sample', plain: 'A trial garment, to see how it sits on a real body.' },
    { word: 'PP sample', plain: 'The last sample. Approve it, and they make the lot.' },
    { word: 'Landed cost', plain: 'What a piece really costs once it’s at your door.' },
  ],
} as const;

export interface WeekTask {
  readonly label: string;
  /** Hours in the week. */
  readonly hours: number;
  /** Who does it with Meridio: you keep direction and approvals. */
  readonly withMeridio: 'you' | 'meridio';
}

/** Grow: your team's week, alone and with Meridio. */
export const GROW_WEEK = {
  title: 'Your team’s week.',
  modes: { alone: 'Just you', together: 'With Meridio' },
  switchLabel: 'Your team’s week: just you, or with Meridio',
  capacity: 40,
  capacityLabel: 'Your week',
  you: 'Your team',
  meridio: 'Meridio',
  tasks: [
    { label: 'Creative direction', hours: 8, withMeridio: 'you' },
    { label: 'Approvals', hours: 4, withMeridio: 'you' },
    { label: 'Design', hours: 10, withMeridio: 'you' },
    { label: 'Tech packs', hours: 9, withMeridio: 'meridio' },
    { label: 'Sample reviews', hours: 7, withMeridio: 'meridio' },
    { label: 'Supplier follow-up', hours: 9, withMeridio: 'meridio' },
    { label: 'Costing', hours: 5, withMeridio: 'meridio' },
  ] satisfies WeekTask[],
  alone: { caption: 'The week runs out before the work does.', over: 'Doesn’t fit' },
  together: {
    caption: 'You keep direction and approvals. We take the follow-up.',
    room: 'Room to create',
  },
} as const;

export interface WeekUpdate {
  readonly text: string;
  /** Which collection it belongs to: an index into `collections`. */
  readonly collection: number;
  /** The few that need a decision from you. The rest, your lead handles. */
  readonly needsYou?: true;
}

/** Scale: a week of updates across three collections, sorted down to the ones that need you. */
export const SCALE_WEEK = {
  title: 'This week, across three collections.',
  collections: [
    { name: 'Spring 27', colour: ['#3f8a63', '#24573c'] },
    { name: 'Resort', colour: ['#5b74c4', '#2f4386'] },
    { name: 'Autumn 27', colour: ['#f17a4f', '#c9431e'] },
  ],
  updates: [
    { text: 'Lab dips in', collection: 0 },
    { text: 'Fit notes sent', collection: 0 },
    { text: 'Pick the trim colour', collection: 0, needsYou: true },
    { text: 'Quote revised', collection: 0 },
    { text: 'Size set booked', collection: 0 },
    { text: 'Trims shipped', collection: 0 },
    { text: 'Tech pack updated', collection: 0 },
    { text: 'Fabric 3 days late', collection: 1 },
    { text: 'Cutting moved', collection: 1 },
    { text: 'Ship date holds', collection: 1 },
    { text: 'Approve the swim fabric', collection: 1, needsYou: true },
    { text: 'Labels proofed', collection: 1 },
    { text: 'Carton marks sent', collection: 1 },
    { text: 'Fit sample in', collection: 2 },
    { text: 'Grading checked', collection: 2 },
    { text: 'Sign off the fit', collection: 2, needsYou: true },
    { text: 'Mill confirmed', collection: 2 },
    { text: 'Costing locked', collection: 2 },
    { text: 'Photos filed', collection: 2 },
  ] satisfies WeekUpdate[],
  handled: 'Handled',
  needsYou: 'Needs you',
  caption: 'Nineteen updates. Three need you. The rest are in Friday’s report, if you’re curious.',
  replay: 'Sort it again',
} as const;

/* ── Every stage ─────────────────────────────────────────────────────────────────────────── */

export const EVERY_STAGE = {
  id: 'every-stage',
  heading: 'Every stage comes with the house rules. No upgrade needed.',
  body: 'However you start, this is how we work.',
  rules: [
    {
      number: 1,
      title: 'No shots in the dark.',
      detail: 'Your vision leads. Data checks it before you spend money on it.',
      href: '/about#data-led',
    },
    {
      number: 2,
      title: 'No surprise invoices.',
      detail: 'Every price comes apart. If a number moves, you approve it first.',
      href: '/about#transparency',
    },
    {
      number: 3,
      title: 'Your designs stay yours.',
      detail: 'Ownership and confidentiality in writing, before we start.',
      href: '/about#ownership',
    },
    {
      number: 4,
      title: 'A room, not a group chat.',
      detail: 'One shared workspace, and a report that writes itself every Friday.',
      href: '/about#workspace',
    },
    {
      number: 5,
      title: 'Approved means approved.',
      detail: 'Production is checked against the sample you signed off.',
      href: '/about#checks',
    },
    {
      number: 6,
      title: '“Eco” needs a receipt.',
      detail: 'No claim goes on your label without the paperwork behind it.',
      href: '/about#sustainability',
    },
  ],
  more: { label: 'Read the house rules', href: '/about' },
} as const;

/* ── The measurements ────────────────────────────────────────────────────────────────────── */

export const SKILLS = [
  { id: 'research', label: 'Research and trends', role: 'Market analyst' },
  { id: 'design', label: 'Design', role: 'Designer' },
  { id: 'technical', label: 'Tech packs and fit', role: 'Technical designer' },
  { id: 'sourcing', label: 'Sourcing and costing', role: 'Sourcing lead' },
  { id: 'production', label: 'Production follow-up', role: 'Production lead' },
  { id: 'quality', label: 'Quality checks', role: 'Quality lead' },
] as const;

export type SkillId = (typeof SKILLS)[number]['id'];

export const MEASUREMENTS = {
  id: 'your-fee',
  heading: 'Three measurements set your fee. Take them now.',
  body: 'How much there is to make, the skills it takes and the pace it runs at. You only pay for the parts we take on.',
  fields: {
    stage: 'Where are you?',
    size: 'How much is there to make?',
    skills: 'What do you need from us?',
    pace: 'How soon?',
  },
  sizes: ['1–5 styles', '6–15 styles', '16–40 styles', 'More than 40'],
  pace: [
    { label: 'No rush', note: '' },
    { label: 'A set drop date', note: '' },
    { label: 'Yesterday', note: 'We’ll tell you honestly what’s possible.' },
  ],
  defaults: {
    stage: 'launch' as EnquiryStageValue,
    size: 1,
    skills: ['design', 'technical', 'sourcing'] as SkillId[],
    pace: 1,
  },
  ticket: {
    title: 'Measurements',
    client: 'Your brand',
    rows: { stage: 'Stage', size: 'Size', skills: 'Skills', pace: 'Pace', team: 'Your team' },
    lead: 'Your lead',
    noSkills: 'Pick at least one',
    fee: 'Fee',
    feeValue: 'Cut once we’ve seen your brief.',
    feeNote: 'In writing, before anything starts.',
    outside: 'Not in the fee: samples, production and freight. Quoted separately, approved by you.',
  },
  send: 'Send us your measurements',
  /** What lands in the enquiry form's "What would you like help with?" field. */
  summary: (parts: { stage: string; size: string; skills: readonly string[]; pace: string }) =>
    [
      'My measurements.',
      `Stage: ${parts.stage}.`,
      `Size: ${parts.size}.`,
      `Skills: ${parts.skills.length ? parts.skills.join('; ') : 'Not sure yet'}.`,
      `Pace: ${parts.pace}.`,
    ].join(' '),
} as const;

/* ── Before you ask ──────────────────────────────────────────────────────────────────────── */

export const PRICING_QUESTIONS = {
  id: 'questions',
  heading: 'Before you ask.',
  items: [
    {
      question: 'Why don’t you publish prices?',
      answer:
        'Because a five-piece capsule and a forty-style season aren’t the same job, and an average would be wrong for both. You get your number in writing once we’ve seen the brief, before anything starts.',
    },
    {
      question: 'Are Launch, Grow and Scale tiers?',
      answer:
        'No. They’re where you are, not how much care you get. Every stage gets the same standards and the same house rules.',
    },
    {
      question: 'What isn’t in the fee?',
      answer:
        'Samples, production and freight. They depend on your choices, so they’re quoted separately, and you approve each one.',
    },
    {
      question: 'Why a retainer?',
      answer:
        'Collections don’t move in a straight line. A retainer keeps the same people on your work while samples come back and suppliers reply. What it covers is agreed before we start.',
    },
    {
      question: 'What if the brief changes?',
      answer: 'We tell you what it changes. The scope or the fee only moves if you approve it.',
    },
    {
      question: 'Can I keep my own factory?',
      answer:
        'Let’s talk about it. We look at what it can do and agree who handles what. If you need new partners, we compare them on more than price.',
    },
  ],
} as const;

export const PRICING_CLOSE = {
  id: 'your-number',
  heading: 'That’s everything but your number. Let’s get you one.',
  body: 'Tell us what you’re making. We’ll come back with the scope, the team and the fee, in writing.',
  cta: { label: 'Get your number', href: '#enquiry' },
} as const;
