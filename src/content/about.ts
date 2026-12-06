import type { FluidTileItem } from '@/components/sections/FluidTileGrid';

/**
 * About page values: transparency and sustainability.
 *
 * Every point here is a working commitment, not a marketing claim. Keep it that way:
 * only add certifications, figures or outcomes that can be evidenced.
 */
export const ABOUT_TRANSPARENCY_CONTENT = {
  id: 'transparency',
  eyebrow: 'TRANSPARENCY',
  heading: 'You should know what you’re saying yes to.',
  body: 'Costs, people, progress and ownership. Nothing about your collection should be a guess.',
  points: [
    {
      title: 'Clear costs',
      description:
        'Your quote broken down into fabric, trims, make and freight. Any change comes back to you for approval first.',
    },
    {
      title: 'Who’s making it',
      description:
        'You know which factory and country will make your collection before production starts.',
    },
    {
      title: 'Where things stand',
      description:
        'Regular updates on samples and production, with delays flagged early, not after the fact.',
    },
    {
      title: 'Who owns what',
      description:
        'Design ownership and confidentiality agreed in writing before development begins.',
    },
  ] satisfies readonly FluidTileItem[],
} as const;

export const ABOUT_SUSTAINABILITY_CONTENT = {
  id: 'sustainability',
  eyebrow: 'SUSTAINABILITY',
  heading: 'We check claims. We don’t make them.',
  body: 'For us it starts with making less that doesn’t sell, and being straight about what has and hasn’t been verified.',
  points: [
    {
      title: 'Make what sells',
      description:
        'Research and forecasting shape the range, so fewer styles miss and less stock is left over.',
    },
    {
      title: 'Fewer wasted samples',
      description:
        'Where it helps, virtual samples settle proportions and details before physical ones are made.',
    },
    {
      title: 'Better materials, honest trade-offs',
      description:
        'Organic, recycled or certified options, with the effect on cost and minimum orders explained.',
    },
    {
      title: 'Claims checked',
      description:
        'We review the evidence behind supplier claims and tell you what’s verified and what isn’t. No “sustainable” label without proof.',
    },
  ] satisfies readonly FluidTileItem[],
} as const;
