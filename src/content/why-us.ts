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

/**
 * A photo or video slot. Until a file is supplied, the slot shows its shot brief so it is clear
 * what goes there. Add `src` (and `poster` for video) to fill it.
 */
export interface MediaSlot {
  readonly kind: 'photo' | 'video';
  readonly src?: string;
  readonly poster?: string;
  /** Describes the finished photo or video for screen readers. */
  readonly alt: string;
  /** What to shoot. Only shown while the slot is empty. */
  readonly brief: string;
}

export const WHY_US_MEDIA = {
  opening: [
    {
      kind: 'video',
      alt: 'Pinning a sleeve at the sampling table',
      brief:
        'The studio at work. Hands pinning a sleeve at the sampling table, close up, daylight.',
    },
    {
      kind: 'photo',
      alt: 'Lab dips and fabric swatches laid out on the studio table',
      brief: 'Lab dips and swatches laid out, shot from straight above.',
    },
    {
      kind: 'photo',
      alt: 'A finished sample on a hanger against a plain wall',
      brief: 'A finished sample on a hanger, against a plain wall.',
    },
  ],
  floor: {
    kind: 'video',
    alt: 'The approved sample and a production piece being measured side by side',
    brief:
      'On the factory floor. The approved sample and a production piece side by side, being measured.',
  },
} as const satisfies { opening: readonly MediaSlot[]; floor: MediaSlot };

export interface PricePart {
  readonly name: string;
  readonly value: number;
  /** The part's colour, lit from above: [top, bottom]. */
  readonly colour: readonly [string, string];
}

export const RULE_PRICE = {
  // Keeps the address the footer, homepage and FAQ already link to.
  id: 'transparency',
  number: 1,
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
  number: 2,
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
  number: 3,
  heading: 'Your collection gets a room. Not a group chat.',
  body: 'Every project runs in one shared workspace: briefs, moodboards, samples, dates, decisions and the people making them. Check where things stand whenever you like. A report writes itself every Friday, so you’ll never need to type “just following up”.',
} as const;

export const RULE_CHECKS = {
  id: 'checks',
  number: 4,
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
  number: 5,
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
