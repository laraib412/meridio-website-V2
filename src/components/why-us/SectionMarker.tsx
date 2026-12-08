import type { ReactNode } from 'react';
import { WHY_US_SECTIONS, type WhyUsSectionId } from '@/content/why-us';
import { cn } from '@/lib/cn';

/** Small section marker: a number, a hairline and a plain label. Replaces chip-style eyebrows. */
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
        'flex items-center gap-3 text-[0.8125rem] leading-none tracking-[-0.005em] text-[#5d626b]',
        className
      )}
    >
      {index !== undefined ? (
        <span className="font-medium tabular-nums text-[var(--text-on-light)]">
          {String(index).padStart(2, '0')}
        </span>
      ) : (
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--signature-coral)]" />
      )}
      <span aria-hidden="true" className="h-px w-7 bg-[rgba(24,29,38,0.22)]" />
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

/** Shared type styles for section headings on the Why us page. */
export const WHY_US_H2 =
  'text-[clamp(2.25rem,4.6vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.045em] text-[var(--text-on-light)] text-balance';

export const WHY_US_LEAD =
  'text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.55] text-[var(--text-body)]';
