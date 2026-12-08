import { cn } from '@/lib/cn';

/**
 * The Meridio logo, drawn once here. Header, footer, mobile drawer and concierge all use these
 * components; the same drawings are kept as files in /public/brand/.
 *
 * - The name: lowercase letters drawn with one even stroke and squared ends. A spot of light has
 *   landed low inside the final o.
 * - The symbol: an arch with the same spot of light resting low inside it.
 * - The lockup: the arch beside the name. This is the logo in the header, footer and mobile menu.
 *
 * Colour rules: letters and arch in ink (white on dark), the light in vermilion. There is only
 * ever one light, so when the name sits next to the symbol the name's light takes the letter colour.
 */

export const BRAND_INK = '#181d26';
export const BRAND_LIGHT = '#e4572e';

const NAME_VIEWBOX = '-2 0 264 63';
const NAME_STROKES =
  'M4 59V36a12 12 0 0 1 24 0v23M28 36a12 12 0 0 1 24 0v23M67 40h32.5a16.25 16.25 0 1 0-3.8 10.45M114.5 59V36a12 12 0 0 1 18-10.4M146 21.5V59M193.5 2V59M208.5 21.5V59';

const SYMBOL_VIEWBOX = '6 11.75 88 88';
const ARCH = 'M17 94V57a33 33 0 0 1 66 0v37';

export interface MeridioWordmarkProps {
  /** `dark` draws ink letters for light backgrounds; `light` draws white letters for dark ones. */
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  /** Whether the o carries the vermilion light. Turn off when the symbol sits beside the name. */
  lit?: boolean;
  /** Let the light settle into the o once, on first paint. Skipped for reduced motion. */
  animate?: boolean;
  className?: string;
}

const wordmarkSizes = {
  sm: 'h-[1.375rem]',
  md: 'h-[1.625rem]',
  lg: 'h-8',
} as const;

function NameMarks({
  letters,
  light,
  animate = false,
  marked = true,
}: {
  letters: string;
  light: string;
  animate?: boolean;
  /** Whether the o's dot is the logo's light. Not in the lockup, where the arch holds the light. */
  marked?: boolean;
}) {
  return (
    <>
      <g fill="none" stroke={letters} strokeWidth={8} strokeLinejoin="round">
        <path d={NAME_STROKES} />
        <circle cx="177.25" cy="40" r="16.25" />
        <circle cx="239.75" cy="40" r="16.25" />
      </g>
      <circle cx="146" cy="8.5" r="5" fill={letters} />
      <circle cx="208.5" cy="8.5" r="5" fill={letters} />
      <circle
        data-brand-light={marked ? '' : undefined}
        className={animate ? 'meridio-light-land' : undefined}
        cx="239.75"
        cy="45"
        r="5"
        fill={light}
      />
    </>
  );
}

export function MeridioWordmark({
  tone = 'dark',
  size = 'md',
  lit = true,
  animate = false,
  className,
}: MeridioWordmarkProps) {
  const letters = tone === 'light' ? '#ffffff' : BRAND_INK;
  return (
    <svg
      role="img"
      aria-label="Meridio"
      data-brand-asset="wordmark"
      viewBox={NAME_VIEWBOX}
      className={cn('block w-auto shrink-0 select-none', wordmarkSizes[size], className)}
    >
      <NameMarks letters={letters} light={lit ? BRAND_LIGHT : letters} animate={animate} />
    </svg>
  );
}

export interface MeridioLockupProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  /** Let the light settle into the arch once, on first paint. Skipped for reduced motion. */
  animate?: boolean;
  className?: string;
}

/**
 * The arch and the name together, as in /public/brand/meridio-lockup.svg. The arch stands as tall
 * as the l, and it carries the one light, so the o's light takes the letter colour.
 */
export function MeridioLockup({
  tone = 'dark',
  size = 'md',
  animate = false,
  className,
}: MeridioLockupProps) {
  const letters = tone === 'light' ? '#ffffff' : BRAND_INK;
  return (
    <svg
      role="img"
      aria-label="Meridio"
      data-brand-asset="lockup"
      viewBox="-2 0 344 63"
      className={cn('block w-auto shrink-0 select-none', wordmarkSizes[size], className)}
    >
      <g transform="translate(-7.77 -10.95) scale(0.74)">
        <path d={ARCH} fill="none" stroke={letters} strokeWidth={13} />
        <circle
          data-brand-light=""
          className={animate ? 'meridio-light-land' : undefined}
          cx="50"
          cy="67"
          r="12"
          fill={BRAND_LIGHT}
        />
      </g>
      <g transform="translate(80.5 0)">
        <NameMarks letters={letters} light={letters} marked={false} />
      </g>
    </svg>
  );
}

export interface MeridioSymbolProps {
  tone?: 'light' | 'dark';
  /** A heavier arch for sizes of 20px and below, so the light still reads. */
  small?: boolean;
  /** Give it a name when it stands alone; leave it out when text beside it already says Meridio. */
  label?: string;
  className?: string;
}

export function MeridioSymbol({
  tone = 'dark',
  small = false,
  label,
  className,
}: MeridioSymbolProps) {
  return (
    <svg
      viewBox={SYMBOL_VIEWBOX}
      data-brand-asset="symbol"
      className={cn('block shrink-0', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <path
        d={ARCH}
        fill="none"
        stroke={tone === 'light' ? '#ffffff' : BRAND_INK}
        strokeWidth={small ? 15 : 13}
      />
      <circle cx="50" cy="67" r="12" fill={BRAND_LIGHT} />
    </svg>
  );
}

export interface MeridioMonogramProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

/** The symbol in a small round badge, used as Meridio's avatar in the concierge chat. */
export function MeridioMonogram({ tone = 'dark', size = 'md', className }: MeridioMonogramProps) {
  return (
    <span
      aria-hidden="true"
      data-brand-asset="monogram"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border',
        size === 'sm' ? 'h-7 w-7' : 'h-8 w-8',
        tone === 'dark'
          ? 'border-[var(--border-light)] bg-white'
          : 'border-[var(--border-dark)] bg-[var(--surface-dark-elevated)]',
        className
      )}
    >
      <MeridioSymbol
        tone={tone}
        small
        className={size === 'sm' ? 'h-4 w-4' : 'h-[1.125rem] w-[1.125rem]'}
      />
    </span>
  );
}
