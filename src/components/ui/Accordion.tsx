'use client';

import * as RadixAccordion from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface AccordionEntry {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  /** Optional follow-on link shown under the answer. */
  readonly link?: { readonly label: string; readonly href: string };
}

export interface AccordionListProps {
  items: readonly AccordionEntry[];
  tone?: 'on-light' | 'on-dark';
  type?: 'single' | 'multiple';
  className?: string;
}

export function AccordionList({
  items,
  tone = 'on-light',
  type = 'single',
  className,
}: AccordionListProps) {
  const borderClass =
    tone === 'on-dark' ? 'border-[var(--border-dark)]' : 'border-[var(--border-light)]';
  const titleClass =
    tone === 'on-dark' ? 'text-[var(--text-on-dark)]' : 'text-[var(--text-on-light)]';
  const bodyClass =
    tone === 'on-dark' ? 'text-[var(--text-on-dark-muted)]' : 'text-[var(--text-on-light-muted)]';

  const content = items.map((item) => (
    <RadixAccordion.Item key={item.id} value={item.id} className={cn('border-b', borderClass)}>
      <RadixAccordion.Header>
        <RadixAccordion.Trigger
          className={cn(
            'group flex min-h-[3.5rem] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium leading-snug transition-colors md:text-[1.0625rem]',
            titleClass
          )}
        >
          <span>{item.question}</span>
          <Plus
            aria-hidden="true"
            strokeWidth={1.5}
            className="h-5 w-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45 motion-reduce:transition-none"
          />
        </RadixAccordion.Trigger>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden">
        <div className={cn('pb-6 pr-8 text-[0.9375rem] leading-[1.65] max-w-[62ch]', bodyClass)}>
          {item.answer}
          {item.link ? (
            <a
              href={item.link.href}
              className={cn(
                'mt-3 flex w-fit items-center gap-1.5 font-medium underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70',
                titleClass
              )}
            >
              {item.link.label}
              <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  ));

  if (type === 'multiple') {
    return (
      <RadixAccordion.Root type="multiple" className={cn('border-t', borderClass, className)}>
        {content}
      </RadixAccordion.Root>
    );
  }

  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      className={cn('border-t', borderClass, className)}
    >
      {content}
    </RadixAccordion.Root>
  );
}
