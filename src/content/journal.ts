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
    slug: 'sample-revisions-technical-brief',
    category: 'Product development',
    title: 'The sample came back wrong. What happens next?',
    description:
      'A sample can reveal a problem or create another round of guesswork. The difference is usually in the brief, the feedback and who owns the decision.',
    publishedAt: '2026-12-07',
    dateLabel: '7 December 2026',
    readTime: '4 min read',
    hero: {
      src: '/images/journal/sample-development.jpg',
      alt: 'Tailor marking fabric at a worktable in a studio',
      caption: 'A sample is useful when it answers a specific question.',
      credit: 'Tima Miroshnichenko / Pexels',
      creditUrl:
        'https://www.pexels.com/photo/a-couturier-marking-a-gray-fabric-on-a-table-6766297/',
    },
    lead: 'The first sample arrives. The fit feels off. The fabric behaves differently from the reference. Someone asks for another round, but nobody has agreed which problem that round is meant to solve.',
    sections: [
      {
        heading: 'A revision needs a diagnosis',
        paragraphs: [
          {
            text: '“Make it better” is understandable feedback in a fitting room, but it is hard to make from. Separate what you are seeing: silhouette, measurements, construction, material behaviour, finishing or a mismatch with the original brief. Decide what needs changing and what is already approved.',
          },
          {
            text: 'Then make one person responsible for consolidating comments. If the designer, buyer and factory each leave different instructions, the next sample may be a response to three different products.',
          },
        ],
      },
      {
        heading: 'The tech pack is the memory of the decision',
        paragraphs: [
          {
            text: 'Measurements, construction details, materials and tolerances should be updated alongside the sample comments. Otherwise, a correction that was obvious in a meeting can disappear when the next person opens the file.',
          },
          {
            text: 'McKinsey’s work on fashion sourcing identifies digital sampling and improved product-development processes as ways companies are trying to gain speed and flexibility. The useful lesson is process discipline: a faster sample is only progress if the underlying decisions are clear.',
            sourceUrl:
              'https://www.mckinsey.com/industries/retail/our-insights/revamping-fashion-sourcing-speed-and-flexibility-to-the-fore',
            sourceLabel: 'McKinsey on product development',
          },
        ],
        image: {
          src: '/images/journal/fabric-selection.jpg',
          alt: 'Hands comparing fabric samples on a table',
          caption: 'Material choices belong in the same conversation as fit and construction.',
          credit: 'Helena Lopes / Pexels',
          creditUrl:
            'https://www.pexels.com/photo/woman-hands-and-colorful-fabric-samples-9492760/',
        },
      },
      {
        heading: 'Before you request sample two',
        paragraphs: [
          {
            text: 'Ask four things: What failed against the agreed brief? What exactly changes? Who signs off the change? Does it affect cost or the delivery date? Those answers turn a new sample into a test instead of another expensive opinion.',
          },
          {
            text: 'This is the work between design and production that can be easy to underestimate. A team that keeps the brief, technical detail and supplier feedback connected gives each revision a purpose.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'McKinsey — Revamping fashion sourcing: Speed and flexibility to the fore',
        url: 'https://www.mckinsey.com/industries/retail/our-insights/revamping-fashion-sourcing-speed-and-flexibility-to-the-fore',
      },
    ],
  },
  {
    slug: 'lowest-fob-total-cost',
    category: 'Sourcing & costing',
    title: 'The lowest quote can become the most expensive choice',
    description:
      'Before choosing a factory on unit price, check what the quote includes, what the product needs and what happens after approval.',
    publishedAt: '2026-12-07',
    dateLabel: '7 December 2026',
    readTime: '4 min read',
    hero: {
      src: '/images/journal/fabric-warehouse.jpg',
      alt: 'Rolls of cloth in a fabric warehouse',
      caption: 'A price only makes sense against a material and delivery plan.',
      credit: 'Kaan Keskin / Pexels',
      creditUrl: 'https://www.pexels.com/photo/clothes-in-a-warehouse-17329670/',
    },
    lead: 'Two suppliers quote the same product. One is cheaper. The decision looks simple until you learn that the cheaper quote assumes a different fabric, a longer material wait and a finishing standard nobody has written down.',
    sections: [
      {
        heading: 'Compare the same product',
        paragraphs: [
          {
            text: 'Ask both suppliers to price the same specification: fabric composition and weight, trims, construction, finishing, quantity, size breakdown, packaging and quality standard. Record any substitution as an alternative, not as if it were the original product.',
          },
          {
            text: 'McKinsey’s 2024 apparel sourcing research describes material price volatility and supply disruption among the pressures facing brands. It also points to closer supplier collaboration and better transparency. That makes the assumptions behind a quote as important as the number on it.',
            sourceUrl:
              'https://www.mckinsey.com/industries/retail/our-insights/reimagining-the-apparel-value-chain-amid-volatility',
            sourceLabel: 'McKinsey apparel sourcing research',
          },
        ],
      },
      {
        heading: 'Know which costs travel with the order',
        paragraphs: [
          {
            text: 'Sampling, testing, rejected units, freight, duties and late delivery can change the economics after a unit price is agreed. Put each item on the costing sheet, including who pays and when it is confirmed. A quote with a lower unit price may still be the better choice, but it should win on a complete comparison.',
          },
          {
            text: 'If the quote uses FOB, name the port and check the agreed trade term. The International Chamber of Commerce defines FOB as delivery on board the buyer’s nominated vessel at the named port; its Incoterms rules allocate responsibilities, costs and risk between buyer and seller. The three letters alone do not tell you your final delivered cost.',
            sourceUrl: 'https://iccwbo.org/business-solutions/incoterms-rules/',
            sourceLabel: 'ICC Incoterms guidance',
          },
        ],
        image: {
          src: '/images/journal/quality-inspection.jpg',
          alt: 'Textile worker inspecting fabric in a factory',
          caption: 'Quality is part of the cost decision, not a check added at the end.',
          credit: 'EqualStock IN / Pexels',
          creditUrl:
            'https://www.pexels.com/photo/textile-worker-in-factory-setting-focused-on-quality-control-31090813/',
        },
      },
      {
        heading: 'What to settle before saying yes',
        paragraphs: [
          {
            text: 'Request a cost breakdown, material availability, sample and bulk lead times, minimum order quantities, inspection criteria and a clear process for changes. Check the factory’s capacity for the date you actually need, not just its ability to make the style eventually.',
          },
          {
            text: 'Costing works best when sourcing, technical development and production planning happen together. The answer is rarely “always choose the cheaper factory” or “always pay more”. It is knowing what each option will really ask of the collection.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'McKinsey — Reimagining the apparel value chain amid volatility',
        url: 'https://www.mckinsey.com/industries/retail/our-insights/reimagining-the-apparel-value-chain-amid-volatility',
      },
      {
        label: 'International Chamber of Commerce — Incoterms rules',
        url: 'https://iccwbo.org/business-solutions/incoterms-rules/',
      },
    ],
  },
  {
    slug: 'production-lead-time-before-sewing',
    category: 'Production planning',
    title: 'The production delay started before production',
    description:
      'Fabric bookings, sample approvals and unanswered questions can consume the calendar before a factory begins cutting. Here is how to see the whole lead time.',
    publishedAt: '2026-12-07',
    dateLabel: '7 December 2026',
    readTime: '4 min read',
    hero: {
      src: '/images/journal/production-floor.jpg',
      alt: 'Workers folding textiles on a factory production floor',
      caption: 'The production floor inherits decisions made long before the line starts.',
      credit: 'EqualStock IN / Pexels',
      creditUrl: 'https://www.pexels.com/photo/textile-factory-workers-folding-fabrics-31259214/',
    },
    lead: 'A factory says production takes six weeks. The collection arrives much later. Neither statement has to be false: the factory clock may start only after fabric, fit, price and purchase order are approved.',
    sections: [
      {
        heading: 'Put every clock on the calendar',
        paragraphs: [
          {
            text: 'Work backward from the date the goods need to be ready. Include design sign-off, sampling rounds, material confirmation, lab dips, testing, costing, purchase order, bulk production, inspection, packing and transit. Give each milestone an owner and a latest decision date.',
          },
          {
            text: 'McKinsey’s research on apparel calendars separates planning and development, sell-in, and production and delivery. Its recommendation to improve collaboration is a reminder that the hand-offs between phases can matter as much as the factory’s sewing time.',
            sourceUrl:
              'https://www.mckinsey.com/industries/retail/our-insights/faster-fashion-how-to-shorten-the-apparel-calendar',
            sourceLabel: 'McKinsey on the apparel calendar',
          },
        ],
      },
      {
        heading: 'Find the decision that is holding the next one',
        paragraphs: [
          {
            text: 'A supplier cannot book a specific fabric if the composition is still changing. A factory cannot lock a production slot if the order quantity is unknown. Quality criteria agreed after bulk cutting cannot protect the same decisions as criteria agreed before it.',
          },
          {
            text: 'When a date moves, ask what it now prevents. Does it delay a trim order, force an alternative material, move inspection or compress transit? A single shared calendar makes those consequences visible while there is still a choice to make.',
          },
        ],
        image: {
          src: '/images/journal/factory-sewing.jpg',
          alt: 'Garment worker sewing near stacks of cut fabric',
          caption: 'The factory stage is one part of the collection calendar.',
          credit: 'EqualStock IN / Pexels',
          creditUrl:
            'https://www.pexels.com/photo/textile-factory-worker-operating-sewing-machine-31047167/',
        },
      },
      {
        heading: 'A faster answer is often better than a rushed factory',
        paragraphs: [
          {
            text: 'Some delays are outside a brand’s control. Others sit in open approvals, unclear ownership and information passed between separate teams. Track those decisions before asking production to recover time that has already been spent.',
          },
          {
            text: 'This is why coordination needs to span design, sourcing and the factory floor. When the people responsible can see the same dependencies, a warning arrives as a decision to make, not as a surprise at dispatch.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'McKinsey — Faster fashion: How to shorten the apparel calendar',
        url: 'https://www.mckinsey.com/industries/retail/our-insights/faster-fashion-how-to-shorten-the-apparel-calendar',
      },
    ],
  },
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
