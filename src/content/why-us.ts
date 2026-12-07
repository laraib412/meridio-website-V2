import type { CareSymbolName } from '@/components/why-us/shared';

/**
 * Why us page copy. Written as the Meridio team talking to a founder,
 * so keep it short, first person plural and free of brochure language.
 */

export const WHY_US_HERO = {
  eyebrow: 'Why Meridio',
  headingLines: ['You always read the label.', 'So here’s ours.'],
  body: 'What we’re made of, how we look after your work, and who you’ll be talking to.',
  labelName: 'MERIDIO',
  labelLine: 'Collection development',
} as const;

export interface CompositionPart {
  readonly part: string;
  readonly fibre: string;
  readonly detail: string;
}

export const WHY_US_COMPOSITION = {
  id: 'composition',
  tag: 'Composition',
  heading: 'Fashion people who speak fluent data.',
  body: 'Between us, we’ve worked on ranges for H&M, M&S, ASOS, Anthropologie and Pull&Bear. We also read the numbers behind them. So when we suggest a colour, a fabric or a price, we can show you why.',
  pullQuote: ['Taste still makes the call.', 'It just doesn’t have to guess.'],
  labelBrand: 'MERIDIO',
  parts: [
    { part: 'Shell', fibre: '100% fashion', detail: 'Design · fit · merchandising' },
    { part: 'Lining', fibre: '100% data', detail: 'Trends · pricing · demand' },
    { part: 'Trims', fibre: '100% technology', detail: 'Costing · tracking · virtual samples' },
  ] satisfies readonly CompositionPart[],
  labelFootnote: 'See reverse for care',
} as const;

export interface CareInstruction {
  readonly symbol: CareSymbolName;
  readonly instruction: string;
  readonly detail: string;
}

/** Every promise here is already stated elsewhere on the site (FAQ, About, homepage). */
export const WHY_US_CARE = {
  // Keeps the address the footer, homepage and FAQ already link to.
  id: 'transparency',
  tag: 'Care instructions',
  heading: 'How we look after your work.',
  intro: 'The other side of our label. Worth reading before you send us a single sketch.',
  labelHeader: 'Meridio · Care',
  instructions: [
    {
      symbol: 'iron',
      instruction: 'Iron out ownership first',
      detail:
        'Who owns the designs, how files are handed over and what stays confidential is agreed in writing before we start. NDAs included.',
    },
    {
      symbol: 'dry-clean',
      instruction: 'P: price in full',
      detail:
        'Your quote is broken down into fabric, trims, make and freight. If anything changes, it comes back to you before we go ahead.',
    },
    {
      symbol: 'wash',
      instruction: 'Check by hand',
      detail:
        'Production is checked against the sample you approved and the specs we agreed. Not against anyone’s memory.',
    },
    {
      symbol: 'no-bleach',
      instruction: 'Do not greenwash',
      detail:
        'We look at the evidence behind supplier claims and tell you what’s verified, what isn’t and what the trade-offs are.',
    },
    {
      symbol: 'no-tumble',
      instruction: 'Do not spin',
      detail:
        'You get regular updates on samples and production. If something slips, you hear it from us early.',
    },
  ] satisfies readonly CareInstruction[],
} as const;

export interface SwingTagField {
  readonly field: string;
  readonly value: string;
  readonly detail: string;
}

export const WHY_US_SWING_TAG = {
  id: 'sustainability',
  tag: 'Swing tag',
  headingLines: ['Make less that sells.', 'Not more that waits.'],
  body: 'Sustainability starts before anyone picks a fabric. It starts with making the right things, in the right numbers.',
  tagBrand: 'Meridio',
  fields: [
    {
      field: 'Qty',
      value: 'Only what sells',
      detail:
        'Research and demand forecasting shape the range, so fewer styles miss and less stock is left over.',
    },
    {
      field: 'Samples',
      value: 'As few as it takes',
      detail:
        'Where it helps, virtual samples settle proportions and details before physical ones are made.',
    },
    {
      field: 'Fibre',
      value: 'Honest trade-offs',
      detail:
        'Organic, recycled or certified options, with the effect on cost and minimum orders explained.',
    },
  ] satisfies readonly SwingTagField[],
} as const;

export const WHY_US_MADE_IN = {
  id: 'made-in',
  tag: 'Made in',
  headingStart: 'Made in',
  headingBlankForScreenReaders: 'the right place for your collection',
  lead: 'We can’t fill that in yet. It depends on what you’re making. Here’s how we decide.',
  criteria: [
    {
      name: 'Capability',
      question: 'Can they make this fabric, construction and finish, and make it well?',
    },
    { name: 'Quantities', question: 'Do their minimum orders fit yours?' },
    { name: 'Lead times', question: 'Can they deliver when you need it?' },
    { name: 'Compliance', question: 'Can they show the evidence behind what they claim?' },
  ],
  priceNote: 'Price matters too. It just isn’t the only thing we compare.',
  facts: [
    'You’ll know the factory’s name and country before production starts.',
    'Already have a factory? We can look at bringing it in.',
  ],
} as const;

export const WHY_US_TEAM = {
  tag: 'Inspected by',
  heading: 'Every collection passes through six pairs of hands.',
} as const;

export const WHY_US_YOUR_LABEL = {
  id: 'your-label',
  tag: 'Your label here',
  heading: 'Now picture yours.',
  body: 'Type your brand name and see it stitched in.',
  inputLabel: 'Your brand name',
  emptyName: 'Your label',
  labelLine: 'Developed with Meridio',
  cta: 'Let’s make the rest',
  maxLength: 22,
} as const;
