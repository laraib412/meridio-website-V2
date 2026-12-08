import type { ReactNode } from 'react';
import { WHY_US_SECTIONS, type WhyUsSectionId } from '@/content/why-us';
import { cn } from '@/lib/cn';

/**
 * Section label in the homepage's eyebrow style (mono, uppercase, tracked), with the section's
 * number in blue so it matches the contents list in the hero.
 */
export function SectionMarker({
  index,
  children,
  className,
}: {
  index?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-mono text-[0.75rem] font-medium uppercase leading-[1.3] tracking-[0.14em] text-[var(--text-on-light-muted)]',
        className
      )}
    >
      {index !== undefined ? (
        <span className="tabular-nums text-[var(--accent-text-on-light)]">
          {String(index).padStart(2, '0')}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-[var(--accent-text-on-light)]"
        />
      )}
      <span aria-hidden="true" className="h-px w-6 bg-[rgba(24,29,38,0.28)]" />
      <span>{children}</span>
    </p>
  );
}

/** The marker for one of the page's sections, numbered and named as in the hero's contents list. */
export function SectionMarkerFor({ id, className }: { id: WhyUsSectionId; className?: string }) {
  const index = WHY_US_SECTIONS.findIndex((section) => section.id === id);
  return (
    <SectionMarker index={index + 1} className={className}>
      {WHY_US_SECTIONS[index]?.label}
    </SectionMarker>
  );
}

/*
 * Shared styles for the Why us page. The page sits on a light sky blue glow, so the palette is
 * white, blue and ink. Any text set straight on the page uses ink, body or the muted token, which
 * all stay readable over the strongest blue at the centre of the glow.
 */

/** Section headings: large Inter semibold with tight tracking, as on the homepage. */
export const WHY_US_H2 =
  'text-[clamp(2.5rem,5.4vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--text-on-light)] text-balance';

export const WHY_US_LEAD =
  'text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.55] text-[var(--text-body)]';

/** Small labels inside cards, in the homepage's mono eyebrow style. */
export const WHY_US_LABEL =
  'font-mono text-[0.6875rem] font-medium uppercase leading-[1.3] tracking-[0.14em] text-[var(--text-on-light-muted)]';

/** Frosted white panel that lets the blue glow through. */
export const WHY_US_GLASS =
  'bg-white/70 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.85),0_1px_2px_rgba(16,36,72,0.05),0_28px_56px_-32px_rgba(16,36,72,0.32)]';
