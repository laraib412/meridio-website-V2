import { cn } from '@/lib/cn';

/**
 * Type for the new direction. Big, plain and few sizes: nothing on this page is smaller than
 * 17px, and there are no eyebrows, footnotes or fine print.
 */
export const t = {
  display1:
    'font-display font-medium text-[clamp(3.25rem,8.4vw,8.75rem)] leading-[0.92] tracking-[-0.045em]',
  display2:
    'font-display font-medium text-[clamp(2.5rem,5.2vw,5.25rem)] leading-[1] tracking-[-0.04em]',
  title:
    'font-display font-medium text-[clamp(1.625rem,2.6vw,2.5rem)] leading-[1.08] tracking-[-0.03em]',
  lead: 'font-display text-[clamp(1.3125rem,1.7vw,1.6875rem)] leading-[1.34] tracking-[-0.012em]',
  body: 'font-display text-[1.125rem] leading-[1.5] tracking-[-0.004em] sm:text-[1.1875rem]',
} as const;

export const ink = 'text-[var(--text-on-light)]';
export const grey = 'text-[var(--stone-600)]';

/**
 * A heading in two tones: the first sentence in ink, the rest in grey. The grey is only used at
 * heading sizes, where it passes contrast for large text.
 */
export function TwoTone({
  text,
  stacked = false,
  className,
}: {
  text: string;
  /** Put the second sentence on its own line on wider screens. */
  stacked?: boolean;
  className?: string;
}) {
  const match = text.match(/^(.+?[.?!])\s+(.+)$/);
  if (!match) return <span className={className}>{text}</span>;
  return (
    <span className={className}>
      <span className={cn(ink, stacked && 'sm:block')}>{match[1]}</span>{' '}
      <span className={cn('text-[var(--stone-500)]', stacked && 'sm:block')}>{match[2]}</span>
    </span>
  );
}

/** A sentence pair for body text: the first sentence in ink, the rest in the body grey. */
export function LeadIn({ text, className }: { text: string; className?: string }) {
  const match = text.match(/^(.+?[.?!])\s+(.+)$/);
  return (
    <span className={cn(grey, className)}>
      {match ? (
        <>
          <span className={ink}>{match[1]}</span> {match[2]}
        </>
      ) : (
        text
      )}
    </span>
  );
}
