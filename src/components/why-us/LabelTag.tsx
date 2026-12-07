import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** A small woven-tape tag with stitched ends, used as the section marker on the Why us page. */
export function LabelTag({
  children,
  tone = 'on-white',
  className,
}: {
  children: ReactNode;
  tone?: 'on-white' | 'on-sand';
  className?: string;
}) {
  const stitch =
    'absolute inset-y-[5px] w-px bg-[repeating-linear-gradient(180deg,rgba(24,29,38,0.32)_0_3px,transparent_3px_5px)]';
  return (
    <span
      className={cn(
        'relative inline-flex items-center px-4 py-[7px] font-mono text-[0.6875rem] uppercase leading-none tracking-[0.2em] text-[var(--text-on-light-muted)]',
        'shadow-[0_1px_0_rgba(24,29,38,0.05),0_1px_3px_rgba(24,29,38,0.06)]',
        tone === 'on-white' ? 'bg-[var(--surface-sand)]' : 'bg-[#fcf8f0]',
        className
      )}
    >
      <span aria-hidden="true" className={cn(stitch, 'left-[5px]')} />
      {children}
      <span aria-hidden="true" className={cn(stitch, 'right-[5px]')} />
    </span>
  );
}
