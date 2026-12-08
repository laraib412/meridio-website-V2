/**
 * Why us page copy, written as house rules. The Meridio team talking to a founder: short, plain,
 * a little offhand, and never at anyone's expense. Each rule answers one thing people worry about
 * when they make a collection, then lets them see it happen rather than take our word for it.
 */

export const WHY_US_OPENING = {
  /** The full stop is drawn: it is the light from the logo, dropping into place. */
  heading: 'Fair question',
  lead: 'Here are our house rules.',
  body: 'They’re short. So are our emails.',
} as const;

export interface IdeaCheck {
  /** The founder's idea, as they'd say it. */
  readonly idea: string;
  /** The idea's colour, lit from above: [top, bottom]. */
  readonly colour: readonly [string, string];
  readonly verdict: string;
  readonly detail: string;
  /** The shape of interest over the season: where it peaks, how high, how wide. */
  readonly demand: {
    readonly base: number;
    readonly height: number;
    readonly peak: number;
    readonly width: number;
  };
  readonly signals: readonly {
    readonly label: string;
    readonly value: number;
    readonly word: string;
  }[];
}

export const RULE_DATA = {
  id: 'data-led',
  number: 1,
  heading: 'No shots in the dark.',
  body: 'Your vision leads. Data checks it before you spend money on it: what people are looking for, what they’ll pay, which sizes sell and how many to make. Less hoping, less guessing, and fewer boxes of stock nobody wanted.',
  forecast: {
    title: 'Will it sell?',
    ideasLabel: 'Your ideas',
    /** Weeks shown, the week we're in, and the week the collection drops. */
    weeks: 20,
    now: 10,
    drop: 14,
    nowLabel: 'Now',
    dropLabel: 'Your drop',
    ideas: [
      {
        idea: 'Boxy overshirt',
        colour: ['#3f8a63', '#24573c'],
        verdict: 'Make it.',
        detail: 'Interest peaks right on your drop date, and similar styles sell at full price.',
        demand: { base: 0.16, height: 0.7, peak: 14, width: 4.5 },
        signals: [
          { label: 'Search interest', value: 0.84, word: 'Climbing' },
          { label: 'Price people pay', value: 0.74, word: 'Right' },
          { label: 'Similar styles', value: 0.88, word: 'Selling' },
        ],
      },
      {
        idea: 'Cropped trench',
        colour: ['#5b74c4', '#2f4386'],
        verdict: 'Make it, in two colours, not five.',
        detail: 'Steady interest, mostly in ink and chalk. The other three would wait in a box.',
        demand: { base: 0.2, height: 0.42, peak: 12.5, width: 6 },
        signals: [
          { label: 'Search interest', value: 0.6, word: 'Steady' },
          { label: 'Price people pay', value: 0.7, word: 'Right' },
          { label: 'Similar styles', value: 0.52, word: 'Mixed' },
        ],
      },
      {
        idea: 'Wide-leg trouser',
        colour: ['#f17a4f', '#c9431e'],
        verdict: 'Hold it for next season.',
        detail: 'Interest is climbing, but it peaks after your drop. Early, not wrong.',
        demand: { base: 0.1, height: 0.82, peak: 22, width: 5 },
        signals: [
          { label: 'Search interest', value: 0.46, word: 'Rising' },
          { label: 'Price people pay', value: 0.68, word: 'Right' },
          { label: 'Similar styles', value: 0.3, word: 'Too early' },
        ],
      },
    ] satisfies IdeaCheck[],
  },
  /** The two small tiles each switch between a guess, in the dark, and the data. */
  modes: { guess: 'Guess', data: 'Data' },
  sizes: {
    title: 'Which sizes?',
    labels: ['XS', 'S', 'M', 'L', 'XL'],
    guess: { caption: 'An even split, and fingers crossed.', values: [20, 20, 20, 20, 20] },
    data: { caption: 'Your size curve, from what actually sells.', values: [8, 22, 34, 24, 12] },
  },
  depth: {
    title: 'How many?',
    guess: {
      caption: 'Make 1,200 up front and hope.',
      start: 1200,
      perWeek: 68,
      reorder: null,
      leftLabel: 'Left over',
    },
    data: {
      caption: 'Make 800. Reorder what sells.',
      start: 800,
      perWeek: 82,
      reorder: { week: 6, amount: 300, label: 'Reorder' },
      leftLabel: 'Left over',
    },
    weeks: 12,
  },
} as const;

export interface PricePart {
  readonly name: string;
  readonly value: number;
  /** The part's colour, lit from above: [top, bottom]. */
  readonly colour: readonly [string, string];
}

export const RULE_PRICE = {
  // Keeps the address the footer, homepage and FAQ already link to.
  id: 'transparency',
  number: 2,
  heading: 'No surprise invoices.',
  body: 'Every quote comes apart into fabric, trims, make and freight. If a number moves, you approve it first. The only surprise should be how good the sample looks.',
  currency: '$',
  unit: 'a piece',
  parts: [
    { name: 'Fabric', value: 11.2, colour: ['#3f8a63', '#24573c'] },
    { name: 'Trims', value: 2.9, colour: ['#f17a4f', '#c9431e'] },
    { name: 'Make', value: 7.4, colour: ['#4a5d9c', '#26346a'] },
    { name: 'Freight', value: 3.1, colour: ['#f0bf45', '#c98f12'] },
  ] satisfies PricePart[],
  change: {
    part: 'Freight',
    by: 0.4,
    reason: 'Freight is up 40 cents. Container rates went up this month.',
    approve: 'Approve +$0.40',
    approved: 'Approved. That’s the only way a price changes here.',
    replay: 'See it again',
  },
} as const;

export const RULE_OWNERSHIP = {
  id: 'ownership',
  number: 3,
  heading: 'Your designs stay yours.',
  body: 'Ownership and confidentiality are agreed in writing before we start. We’ll sign the NDA before you’ve finished saying “NDA”.',
  paper: {
    title: 'Before we start',
    clauses: [
      'Your designs, tech packs and samples belong to you.',
      'We don’t reuse them, resell them or show them off.',
      'Everything you share stays confidential.',
    ],
    signatures: ['Meridio', 'You'],
  },
  stamp: 'Yours',
  /** The button's label after each extra stamp. The last one sticks. */
  again: [
    'Stamp it again',
    'Once more, for luck',
    'It’s very much yours',
    'Okay. It’s yours. We get it.',
  ],
} as const;

export const RULE_ROOM = {
  id: 'workspace',
  number: 4,
  heading: 'Your collection gets a room. Not a group chat.',
  body: 'Every project runs in one shared workspace: briefs, moodboards, samples, dates, decisions and the people making them. Check where things stand whenever you like. A report writes itself every Friday, so you’ll never need to type “just following up”.',
} as const;

export const RULE_CHECKS = {
  id: 'checks',
  number: 5,
  heading: 'Approved means approved.',
  body: 'We check production against the sample you signed off, point by point, before anything ships. Memory makes a terrible spec sheet.',
  word: 'Approved',
  /** The one letter that stays out of line until it is flagged and fixed. */
  flaggedLetter: 5,
  flag: 'Sleeve 4mm long. Fixed before bulk.',
} as const;

export interface ReceiptLine {
  readonly claim: string;
  readonly status: 'Checked' | 'Requested' | 'No proof';
  readonly note: string;
}

export const RULE_RECEIPT = {
  // Keeps the address the footer and the FAQ answer already link to.
  id: 'sustainability',
  number: 6,
  heading: '“Eco” needs a receipt.',
  body: 'When a supplier says organic or recycled, we ask for the certificate and tell you what’s been checked and what hasn’t. We’d also rather you make less that sells than more that waits.',
  receipt: {
    title: 'Claims check',
    project: 'Autumn 27',
    lines: [
      {
        claim: 'Organic cotton',
        status: 'Checked',
        note: 'Certificate on file. Scope matches the mill.',
      },
      {
        claim: 'Recycled polyester',
        status: 'Requested',
        note: 'Asked the mill. Due Friday.',
      },
      {
        claim: '“Low-impact dye”',
        status: 'No proof',
        note: 'So it stays off the label.',
      },
    ] satisfies ReceiptLine[],
    total: { label: 'Claims you can make', value: '1' },
    footer: ['Make less that sells.', 'Not more that waits.'],
  },
  again: 'Print it again',
} as const;

export const WHY_US_CLOSE = {
  id: 'your-turn',
  heading: 'That’s the whole pitch. No 40-page deck.',
  body: 'Tell us what you’re making. We’ll tell you how we’d do it, what it costs and how long it takes.',
  cta: { label: 'Tell us what you’re building', href: '#enquiry' },
} as const;
