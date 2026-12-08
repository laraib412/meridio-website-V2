'use client';

import { ButtonLink } from '@/components/ui/Button';
import type { EnquiryStageValue } from '@/content/enquiry';
import { cn } from '@/lib/cn';
import { requestEnquiryStage } from '@/lib/enquiry/stage-selection';

/** A two- or three-way switch, in the same shape as the Guess / Data switch on Why us. */
export function Switch<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly { readonly value: T; readonly label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex shrink-0 rounded-full bg-[var(--grey-100)] p-1', className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'cursor-pointer rounded-full px-3.5 py-1.5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-on-light)] sm:px-4 sm:text-base',
            value === option.value
              ? 'bg-[var(--text-on-light)] text-white'
              : 'text-[var(--grey-600)] hover:text-[var(--text-on-light)]'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Jumps to the enquiry form with this stage already picked. */
export function StageCta({ stage, label }: { stage: EnquiryStageValue; label: string }) {
  return (
    <ButtonLink href="#enquiry" size="lg" onClick={() => requestEnquiryStage(stage)}>
      {label}
    </ButtonLink>
  );
}
