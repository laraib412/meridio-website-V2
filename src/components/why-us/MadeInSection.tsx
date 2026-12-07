'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_MADE_IN } from '@/content/why-us';
import { LabelTag } from './LabelTag';
import { useEnter, useRise } from './shared';

/** A tick in a ring, drawn in once it scrolls into view. */
function Check({ delay }: { delay: number }) {
  const enter = useEnter();
  const draw = (extra: number) =>
    enter(
      { pathLength: 0 },
      { pathLength: 1 },
      { delay: delay + extra, duration: 0.7, amount: 0.6 }
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 text-[var(--text-on-light)]">
      <motion.circle
        cx="14"
        cy="14"
        r="12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        {...draw(0)}
      />
      <motion.path
        d="M9 14.4l3.3 3.2L19.2 10.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...draw(0.35)}
      />
    </svg>
  );
}

export function MadeInSection() {
  const enter = useEnter();
  const rise = useRise();
  const content = WHY_US_MADE_IN;

  return (
    <section
      id={content.id}
      aria-labelledby="made-in-heading"
      className="scroll-mt-20 border-b border-[var(--border-light)] bg-[var(--surface-light)] py-24 sm:py-32"
    >
      <Container>
        <div className="max-w-4xl">
          <LabelTag>{content.tag}</LabelTag>
          <motion.h2
            id="made-in-heading"
            className="mt-7 text-[clamp(2.6rem,6.4vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em] text-[var(--text-on-light)]"
            {...rise(0)}
          >
            {content.headingStart}{' '}
            <span className="sr-only">{content.headingBlankForScreenReaders}</span>
            <motion.span
              aria-hidden="true"
              className="inline-block h-[0.06em] w-[3.4em] origin-left translate-y-[-0.1em] bg-[var(--text-on-light)] align-baseline"
              {...enter({ scaleX: 0 }, { scaleX: 1 }, { delay: 0.3, duration: 1.1, amount: 0.6 })}
            />
            <span aria-hidden="true">.</span>
          </motion.h2>
          <motion.p
            className="mt-7 max-w-[36ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.5] text-[var(--text-body)]"
            {...rise(0.08)}
          >
            {content.lead}
          </motion.p>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--border-light)] sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {content.criteria.map((item, index) => (
            <li
              key={item.name}
              className="flex flex-col gap-5 bg-[var(--surface-light)] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[var(--text-on-light-muted)]">
                  {String(index + 1).padStart(2, '0')} · {item.name}
                </span>
                <Check delay={0.15 + index * 0.22} />
              </div>
              <p className="text-[1.1875rem] leading-[1.4] tracking-[-0.015em] text-[var(--text-on-light)]">
                {item.question}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[0.95rem] text-[var(--text-on-light-muted)]">{content.priceNote}</p>

        <div className="mt-14 grid gap-6 border-t border-[var(--border-light)] pt-10 sm:mt-16 md:grid-cols-2 md:gap-12">
          {content.facts.map((fact) => (
            <p
              key={fact}
              className="max-w-[30ch] text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.3] tracking-[-0.025em] text-[var(--text-on-light)]"
            >
              {fact}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
