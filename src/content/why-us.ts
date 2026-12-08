/**
 * Why us page copy. The Meridio team talking to a founder: short, plain, a little offhand.
 * Lead with what people actually worry about when they make a collection, answer it, move on.
 * Every promise here is already made elsewhere on the site (FAQ, homepage, working standards).
 */

export const WHY_US_HERO = {
  heading: 'We’ll take it from here.',
  /** The heading's two lines on wide screens. */
  headingLines: ['We’ll take it', 'from here.'],
  lead: 'Meridio is a design and development studio.',
  body: 'We take collections from the first idea to the finished product, and keep you in the loop the whole way.',
  cta: { label: 'Tell us what you’re building', href: '#enquiry' },
} as const;

export interface PainPoint {
  /** What a founder says when it goes wrong, in their words. */
  readonly question: string;
  /** Our answer, starting with the short version. */
  readonly answer: string;
  readonly detail: string;
}

export const WHY_US_PAIN_POINTS = {
  // Keeps the address the footer, homepage and FAQ already link to.
  id: 'transparency',
  heading: 'You’ve probably asked one of these.',
  items: [
    {
      question: '“Who owns these designs?”',
      answer: 'You do.',
      detail:
        'Ownership, file handover and confidentiality are agreed in writing before we start. NDAs included.',
    },
    {
      question: '“Why did the price change?”',
      answer: 'It doesn’t, without your OK.',
      detail:
        'Every quote is split into fabric, trims, make and freight. If anything moves, you see it and approve it first.',
    },
    {
      question: '“That’s not what I approved.”',
      answer: 'We check against what you approved.',
      detail:
        'Production is checked against the sample you signed off and the specs we agreed. Not against anyone’s memory.',
    },
    {
      question: '“Any news on my order?”',
      answer: 'You’ll hear before you ask.',
      detail:
        'Regular updates on samples and production. If something slips, you hear it from us, early.',
    },
    {
      question: '“Who’s actually making this?”',
      answer: 'You’ll know.',
      detail: 'The factory’s name and country, before production starts.',
    },
  ] satisfies readonly PainPoint[],
} as const;

export const WHY_US_TASTE = {
  id: 'composition',
  heading: 'Taste makes the call. It just doesn’t have to guess.',
  body: 'We design, fit and merchandise collections. We also read the numbers behind them: trends, pricing, demand. So when we suggest a colour, a fabric or a price, we can show you why.',
} as const;

export interface TeamCredit {
  readonly id: string;
  readonly role: string;
  readonly name: string;
  readonly line: string;
}

export const WHY_US_TEAM = {
  id: 'team',
  heading: 'The people behind your collection.',
  body: 'Design, data, operations, strategy, product and compliance. One team.',
  credits: [
    {
      id: 'anshita',
      role: 'Design',
      name: 'Anshita',
      line: 'Founder. Sets the creative direction and holds every collection to it.',
    },
    {
      id: 'zain',
      role: 'Intelligence',
      name: 'Zain',
      line: 'Reads the market and the numbers, so range decisions aren’t guesses.',
    },
    {
      id: 'laraib',
      role: 'Operations',
      name: 'Laraib',
      line: 'Keeps sampling, suppliers and production on schedule.',
    },
    {
      id: 'chayanika',
      role: 'Strategy',
      name: 'Chayanika',
      line: 'Works out who the collection is for and how it fits your brand.',
    },
    {
      id: 'vinod',
      role: 'Product',
      name: 'Vinod',
      line: 'Merchandising and fit. Turns sample feedback into the next revision.',
    },
    {
      id: 'sebukta',
      role: 'Compliance',
      name: 'Sebukta',
      line: 'Contracts, NDAs and the evidence behind supplier claims.',
    },
  ] satisfies readonly TeamCredit[],
} as const;

export const WHY_US_MADE_IN = {
  id: 'made-in',
  headingStart: 'Made in',
  headingBlankForScreenReaders: 'the right place for your collection',
  lead: 'We can’t fill that in yet. It depends on what you’re making. Here’s how we decide.',
  criteria: [
    { name: 'Capability', question: 'Can they make this fabric, construction and finish well?' },
    { name: 'Quantities', question: 'Do their minimum orders fit yours?' },
    { name: 'Timing', question: 'Can they deliver when you need it?' },
    { name: 'Evidence', question: 'Can they show the proof behind what they claim?' },
  ],
  notes: [
    'Price matters too. It just isn’t the only thing we compare.',
    'Already have a factory? We can look at bringing it in.',
  ],
} as const;

export interface SustainabilityPoint {
  readonly value: string;
  readonly detail: string;
}

export const WHY_US_SUSTAINABILITY = {
  id: 'sustainability',
  heading: 'Make less that sells. Not more that waits.',
  body: 'Sustainability starts before anyone picks a fabric. It starts with making the right things, in the right numbers.',
  points: [
    {
      value: 'Only what sells.',
      detail:
        'Research and demand forecasting shape the range, so fewer styles miss and less stock is left over.',
    },
    {
      value: 'As few samples as it takes.',
      detail:
        'Where it helps, virtual samples settle proportions and details before physical ones are made.',
    },
    {
      value: 'Honest trade-offs.',
      detail:
        'Organic, recycled or certified options, with the evidence checked and the effect on cost and minimums explained.',
    },
  ] satisfies readonly SustainabilityPoint[],
} as const;

export const WHY_US_CLOSE = {
  id: 'your-turn',
  heading: 'That’s us. Your turn.',
  body: 'Tell us what you’re making. We’ll tell you honestly how we’d go about it.',
  cta: { label: 'Tell us what you’re building', href: '#enquiry' },
} as const;
