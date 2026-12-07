export interface JournalImage {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly credit: string;
  readonly creditUrl: string;
}

export interface JournalParagraph {
  readonly text: string;
  readonly sourceUrl?: string;
  readonly sourceLabel?: string;
}

export interface JournalArticle {
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly publishedAt: string;
  readonly dateLabel: string;
  readonly readTime: string;
  readonly hero: JournalImage;
  readonly lead: string;
  readonly sections: readonly {
    readonly heading: string;
    readonly paragraphs: readonly JournalParagraph[];
    readonly image?: JournalImage;
  }[];
  readonly sources: readonly { label: string; url: string }[];
}

export const JOURNAL_ARTICLES: readonly JournalArticle[] = [
  {
    slug: 'pantone-aqua-splash-2027',
    category: 'Colour & collections',
    title: 'Aqua Splash is here. Does it belong in your next collection?',
    description:
      'Pantone’s 2027 colour is a blue-green called Aqua Splash. Here is how to decide whether a cultural signal deserves space in an actual range.',
    publishedAt: '2026-12-07',
    dateLabel: '7 December 2026',
    readTime: '3 min read',
    hero: {
      src: '/images/journal/teal-fabric.jpg',
      alt: 'Close view of folds and weave in teal fabric',
      caption: 'A textile study, not an official Pantone colour match.',
      credit: 'Landiva Weber / Pexels',
      creditUrl: 'https://www.pexels.com/photo/close-up-of-a-fabric-10479168/',
    },
    lead: 'A colour can be everywhere in conversation and still be wrong for your customer. The useful question is what the colour would do inside your range.',
    sections: [
      {
        heading: 'What Pantone actually announced',
        paragraphs: [
          {
            text: 'Pantone named PANTONE 14-4812 Aqua Splash its Colour of the Year for 2027. It describes the shade as a blue-green associated with renewal and adaptability.',
            sourceUrl: 'https://www.pantone.com/color-of-the-year/2027',
            sourceLabel: 'Pantone’s announcement',
          },
          {
            text: 'Pantone says its annual selection explores the relationship between colour and culture; the programme is not intended to dictate trends.',
            sourceUrl: 'https://www.pantone.com/color-of-the-year',
            sourceLabel: 'Pantone’s programme',
          },
          {
            text: 'That distinction matters to a fashion brand. A cultural reference can start a conversation about a collection, but it cannot tell you which customer will buy a particular product, at what price, in which season.',
          },
        ],
      },
      {
        heading: 'Give the colour a job',
        paragraphs: [
          {
            text: 'Before adding a new shade, decide whether it is a lead colour, a small accent or simply a useful reference. A lead colour has to carry enough products and demand to justify the commitment. An accent can give a familiar range some energy without asking the entire collection to change direction.',
          },
          {
            text: 'Then put it beside your existing palette and the products your customer already responds to. If it competes with your strongest colours, or only looks convincing in a moodboard, it may not earn a place in the range.',
          },
        ],
        image: {
          src: '/images/journal/fabric-selection.jpg',
          alt: 'Hands comparing colourful fabric samples on a table',
          caption: 'The real decision happens with materials beside one another.',
          credit: 'Helena Lopes / Pexels',
          creditUrl:
            'https://www.pexels.com/photo/woman-hands-and-colorful-fabric-samples-9492760/',
        },
      },
      {
        heading: 'Move from screen to cloth',
        paragraphs: [
          {
            text: 'The same colour can read differently on cotton, satin and a textured knit. Ask for physical lab dips or material samples, review them in the intended fabric and light, and confirm that the supplier can reproduce the approved result at the quantity and price your range needs.',
          },
          {
            text: 'A colour decision is also a sourcing decision. Availability, minimums, dye consistency and lead time belong in the discussion before a shade becomes a promise in a line plan.',
          },
        ],
      },
      {
        heading: 'The Meridio view',
        paragraphs: [
          {
            text: 'Use Aqua Splash as a prompt to investigate, not a reason to add a style. Customer evidence, range balance and a workable material plan should decide whether it makes the cut.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'Pantone — Colour of the Year 2027',
        url: 'https://www.pantone.com/color-of-the-year/2027',
      },
      {
        label: 'Pantone — What is Colour of the Year?',
        url: 'https://www.pantone.com/color-of-the-year',
      },
    ],
  },
  {
    slug: 'state-of-fashion-2027-assortment-and-cost',
    category: 'Market intelligence',
    title: 'Fashion’s 2027 outlook puts more weight on every product decision',
    description:
      'The BoF–McKinsey State of Fashion 2027 forecasts modest growth while product costs rise. What does that mean for assortment, sourcing and production?',
    publishedAt: '2026-12-07',
    dateLabel: '7 December 2026',
    readTime: '3 min read',
    hero: {
      src: '/images/journal/factory-sewing.jpg',
      alt: 'Garment worker sewing beside stacks of cut fabric in a factory',
      caption: 'Production decisions become more consequential when costs rise.',
      credit: 'EqualStock IN / Pexels',
      creditUrl:
        'https://www.pexels.com/photo/textile-factory-worker-operating-sewing-machine-31047167/',
    },
    lead: 'A low-growth market leaves less room for a collection that is too broad, too late or too expensive to make. The latest industry outlook makes the case for tighter decisions before production starts.',
    sections: [
      {
        heading: 'The forecast behind the headline',
        paragraphs: [
          {
            text: 'The Business of Fashion and McKinsey expect fashion retail sales in China, Europe and the United States to grow by roughly zero to five percent in 2027, with differences between markets. Their report also points to more selective demand: growth exists, but it is concentrated in particular customer groups and places.',
            sourceUrl: 'https://www.mckinsey.com/industries/retail/our-insights/state-of-fashion',
            sourceLabel: 'BoF–McKinsey outlook',
          },
          {
            text: 'This is a market forecast, not a prediction for any one brand. The practical reading is to be more precise about who a range is for and what each product contributes.',
          },
        ],
      },
      {
        heading: 'Cost pressure begins before the factory floor',
        paragraphs: [
          {
            text: 'In the report’s executive survey, 90 percent of fashion leaders expect cost of goods to rise by at least one percent in 2027; 45 percent expect pressure from fibre and fabric costs. Those are expectations from surveyed executives, not a guaranteed increase for every supplier or material.',
            sourceUrl:
              'https://www.mckinsey.com/~/media/mckinsey/industries/retail/our%20insights/state%20of%20fashion%202027/sof2027-pdf.pdf#page=13',
            sourceLabel: 'State of Fashion 2027, p. 13',
          },
          {
            text: 'A product can become expensive long before a final quote arrives: a material that is hard to source, a specification that leaves decisions open, or another sampling round after the fit should have been settled. Each choice affects the calendar as well as the cost.',
          },
        ],
        image: {
          src: '/images/journal/fabric-rolls.jpg',
          alt: 'Rolls of fabric stored on racks in a textile facility',
          caption: 'Material availability and minimums shape what a collection can become.',
          credit: 'Pixabay / Pexels',
          creditUrl: 'https://www.pexels.com/photo/rolled-textile-lot-in-shallow-photo-236748/',
        },
      },
      {
        heading: 'Fewer assumptions in the assortment',
        paragraphs: [
          {
            text: 'The same survey places inventory and assortment optimisation among the leading ways executives plan to protect margins. For a brand building a range, that starts with deciding what deserves development time. Similar styles competing for the same customer need a clear reason to coexist.',
            sourceUrl:
              'https://www.mckinsey.com/~/media/mckinsey/industries/retail/our%20insights/state%20of%20fashion%202027/sof2027-pdf.pdf#page=13',
            sourceLabel: 'State of Fashion 2027, p. 13',
          },
          {
            text: 'A tighter assortment is only useful if the remaining products are executable. Check material options, target cost, sample requirements and production capacity while the range is still being shaped, not after every design is approved.',
          },
        ],
      },
      {
        heading: 'The Meridio view',
        paragraphs: [
          {
            text: 'The report does not prescribe one collection strategy. It does make a stronger case for connecting market research, product selection and supplier reality early. The products that survive that scrutiny have a better reason to be made.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'BoF–McKinsey — The State of Fashion 2027 overview',
        url: 'https://www.mckinsey.com/industries/retail/our-insights/state-of-fashion',
      },
      {
        label: 'BoF–McKinsey — The State of Fashion 2027 report, p. 13',
        url: 'https://www.mckinsey.com/~/media/mckinsey/industries/retail/our%20insights/state%20of%20fashion%202027/sof2027-pdf.pdf#page=13',
      },
    ],
  },
] as const;

export function getJournalArticle(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}
