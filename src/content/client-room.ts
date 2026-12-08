/**
 * The client room demo on Why us: what a project looks like from the inside. The brand, project
 * and dates are made up, and the client is always "You", so no real client is ever shown.
 * People appear by role, not by name.
 */

export type RoomPersonId = 'design' | 'sourcing' | 'production' | 'quality' | 'you';

export interface RoomPerson {
  readonly id: RoomPersonId;
  readonly label: string;
  readonly initial: string;
  /** Avatar colour, lit from above: [top, bottom]. */
  readonly colour: readonly [string, string];
}

export const ROOM_PEOPLE: readonly RoomPerson[] = [
  { id: 'design', label: 'Design', initial: 'D', colour: ['#5b74c4', '#2f4386'] },
  { id: 'sourcing', label: 'Sourcing', initial: 'S', colour: ['#4f9a72', '#2a6045'] },
  { id: 'production', label: 'Production', initial: 'P', colour: ['#f0bf45', '#c98f12'] },
  { id: 'quality', label: 'Quality', initial: 'Q', colour: ['#8a8f99', '#545a66'] },
  { id: 'you', label: 'You', initial: 'Y', colour: ['#f17a4f', '#c9431e'] },
];

export const ROOM_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'moodboard', label: 'Moodboard' },
  { id: 'whiteboard', label: 'Whiteboard' },
  { id: 'messages', label: 'Messages' },
  { id: 'report', label: 'Report' },
] as const;

export type RoomTabId = (typeof ROOM_TABS)[number]['id'];

export const ROOM = {
  client: 'Your brand',
  project: 'Autumn 27',
  status: 'On track',

  overview: {
    progress: 62,
    phases: [
      { name: 'Design', state: 'done' },
      { name: 'Tech packs', state: 'done' },
      { name: 'Sampling', state: 'now' },
      { name: 'Production', state: 'next' },
      { name: 'Shipping', state: 'next' },
    ],
    stats: [
      { label: 'Styles approved', value: '8 of 12' },
      { label: 'Fit samples', value: '14 Jan' },
      { label: 'Budget', value: 'Within quote' },
      { label: 'Ship date', value: '2 Apr' },
    ],
    waiting: { label: 'Waiting on you', value: 'Pick the trim colour for style 07' },
    team: [
      { who: 'design', on: 'Fit notes, styles 05 to 08' },
      { who: 'sourcing', on: 'A heavier bottle green' },
      { who: 'production', on: 'Lab dips with the mill' },
      { who: 'quality', on: 'Fit checks, style 04' },
    ],
    activity: [
      { who: 'sourcing', text: 'pinned 3 fabric options to the moodboard', when: '10 min' },
      { who: 'quality', text: 'passed the fit sample for style 04', when: '1 h' },
      { who: 'auto', text: 'Reminder sent to the mill: lab dips due Friday', when: '2 h' },
      { who: 'you', text: 'approved the colour for style 03', when: '1 d' },
    ],
  },

  timeline: {
    /** Month columns. Bars are placed in months from the start of the first column. */
    months: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    today: 1.25,
    rows: [
      { name: 'Design', start: 0, end: 0.9, state: 'done' },
      { name: 'Tech packs', start: 0.6, end: 1.3, state: 'done' },
      { name: 'Lab dips', start: 1, end: 1.6, state: 'now' },
      { name: 'Proto samples', start: 1.1, end: 2, state: 'now' },
      { name: 'Fit approval', start: 2, end: 2.45, state: 'next' },
      { name: 'Bulk fabric', start: 2.3, end: 3.1, state: 'next', slip: 0.1 },
      { name: 'Production', start: 3.1, end: 4.4, state: 'next' },
      { name: 'Quality check', start: 4.2, end: 4.75, state: 'next' },
    ],
    ship: { label: 'Ship, 2 Apr', at: 5.05 },
    note: 'The mill is 3 days late on bulk fabric. We moved cutting, so the ship date holds.',
  },

  moodboard: {
    line: 'Workwear, but soft.',
    colours: [
      { name: 'Bottle', colour: ['#3c6b4f', '#1f3d2b'] },
      { name: 'Brick', colour: ['#b65436', '#7f3019'] },
      { name: 'Ink', colour: ['#34405e', '#161c2c'] },
      { name: 'Chalk', colour: ['#f4f4f2', '#d9d9d6'] },
    ],
    fabrics: [
      { name: 'Brushed twill', weave: 'twill', colour: '#2f5a41', likes: 3 },
      { name: 'Rib knit', weave: 'rib', colour: '#d8d8d5', likes: 2 },
      { name: 'Herringbone', weave: 'herringbone', colour: '#2a3350', likes: 4 },
    ],
    comment: { who: 'you', text: 'More of this.' },
  },

  whiteboard: {
    notes: [
      { text: 'Workwear, but soft.', tone: 'yellow', x: 6, y: 10, tilt: -2 },
      { text: 'Keep the pocket. Lose the zip.', tone: 'blue', x: 40, y: 6, tilt: 1.5 },
      { text: 'Drop 2: same fabric, new colour', tone: 'green', x: 70, y: 16, tilt: -1 },
      { text: 'Cost target: under $25 a piece', tone: 'pink', x: 12, y: 56, tilt: 1 },
    ],
    vote: {
      question: 'Crew or mock neck?',
      options: [
        { label: 'Crew', votes: 2 },
        { label: 'Mock', votes: 3 },
      ],
    },
  },

  messages: {
    thread: [
      {
        who: 'production',
        text: 'Fit sample for style 04 is in. Photos and measurements are in Samples. The sleeve is 4mm long, so we’ve asked for a fix.',
        when: '09:12',
      },
      {
        who: 'you',
        text: 'Thanks. Can we see the bottle green in a heavier weight?',
        when: '09:40',
      },
      {
        who: 'sourcing',
        text: 'Two options land Tuesday. We’ll pin them to the moodboard.',
        when: '09:46',
      },
    ],
    incoming: {
      who: 'production',
      text: 'Lab dips approved. Bulk dyeing starts Monday.',
      when: 'Now',
    },
    draft: 'Just following up on',
    empty: 'Nothing to chase.',
  },

  report: {
    title: 'Friday report, week 6',
    sent: 'Written by the workspace. Sent to you at 5pm.',
    progress: [8, 17, 26, 38, 53, 62],
    numbers: [
      { label: 'Done', value: '62%', change: '+9 this week' },
      { label: 'Ship date', value: '2 Apr', change: 'Unchanged' },
      { label: 'Budget', value: 'On quote', change: 'No changes' },
    ],
    sections: [
      {
        heading: 'Done this week',
        items: [
          'Fit sample for style 04 passed. Sleeve fix requested.',
          'Colour approved for style 03.',
          'Three new fabric options on the moodboard.',
        ],
      },
      {
        heading: 'Next week',
        items: ['Lab dips back from the mill.', 'Fit samples for styles 05 to 08.'],
      },
      { heading: 'Waiting on you', items: ['Trim colour for style 07.'] },
    ],
    automations: [
      'A sample is approved: the timeline updates and production hears about it.',
      'A date slips: you hear the same day, with the new plan.',
      'It’s Friday at 5pm: this report goes out.',
    ],
  },
} as const;
