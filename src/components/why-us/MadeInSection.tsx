'use client';

import { motion, type Variants } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_MADE_IN } from '@/content/why-us';
import { cn } from '@/lib/cn';
import {
  SectionMarkerFor,
  WHY_US_GLASS,
  WHY_US_H2,
  WHY_US_LABEL,
  WHY_US_LEAD,
} from './SectionMarker';
import { EASE, useEnter, usePrefersReducedMotion, useRise } from './shared';

/**
 * A tick in a ring, drawn once its row scrolls into view. The whole icon watches the viewport and
 * passes the cue to both strokes: a tiny path watched on its own may never count as fully in view.
 */
function Check({ delay }: { delay: number }) {
  const reduce = usePrefersReducedMotion();
  const stroke = (extra: number): Variants => ({
    hidden: { pathLength: 0 },
    shown: {
      pathLength: 1,
      transition: reduce ? { duration: 0 } : { duration: 0.7, delay: delay + extra, ease: EASE },
    },
  });
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className="size-7 text-[var(--text-on-light)]"
      {...(reduce
        ? { initial: false, animate: 'shown' }
        : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.6 } })}
    >
      <motion.circle
        cx="14"
        cy="14"
        r="12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        variants={stroke(0)}
      />
      <motion.path
        d="M9 14.4l3.3 3.2L19.2 10.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={stroke(0.35)}
      />
    </motion.svg>
  );
}

/** Factories and sourcing: no country named up front, just how the right one is chosen. */
export function MadeInSection() {
  const enter = useEnter();
  const rise = useRise();
  const content = WHY_US_MADE_IN;

  return (
    <section
      id={content.id}
      aria-labelledby="made-in-heading"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMarkerFor id="made-in" />
            <motion.h2 id="made-in-heading" className={cn(WHY_US_H2, 'mt-7')} {...rise(0)}>
              {content.headingStart}{' '}
              <span className="sr-only">{content.headingBlankForScreenReaders}</span>
              <motion.span
                aria-hidden="true"
                className="inline-block h-[0.07em] w-[3.2em] origin-left translate-y-[-0.12em] rounded-full bg-[linear-gradient(90deg,var(--accent-text-on-light),#93c5fd)] align-baseline"
                {...enter(
                  { scaleX: 0 },
                  { scaleX: 1 },
                  { delay: 0.35, duration: 1.2, amount: 0.6 }
                )}
              />
              <span aria-hidden="true">.</span>
            </motion.h2>
          </div>
          <motion.p
            className={cn(WHY_US_LEAD, 'max-w-[34ch] lg:col-span-4 lg:col-start-9')}
            {...rise(0.1)}
          >
            {content.lead}
          </motion.p>
        </div>

        <ol className="mt-16 border-b border-[rgba(24,29,38,0.14)] sm:mt-20">
          {content.criteria.map((item, index) => (
            <li
              key={item.name}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-t border-[rgba(24,29,38,0.12)] py-7 sm:py-8 lg:grid-cols-12 lg:gap-x-8"
            >
              <p className={cn(WHY_US_LABEL, 'flex items-baseline gap-3 lg:col-span-3')}>
                <span className="tabular-nums text-[var(--accent-text-on-light)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.name}
              </p>
              <div className="col-start-2 row-start-1 justify-self-end lg:col-span-1 lg:col-start-12">
                <Check delay={0.1 + index * 0.08} />
              </div>
              <p className="col-span-2 text-[clamp(1.5rem,2.5vw,2.375rem)] font-medium leading-[1.15] tracking-[-0.04em] text-[var(--text-on-light)] lg:col-span-8">
                {item.question}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[0.9375rem] text-[var(--text-on-light-muted)]">
          {content.priceNote}
        </p>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {content.facts.map((fact, index) => (
            <motion.p
              key={fact}
              className={cn(
                'rounded-[1.5rem] p-8 text-[clamp(1.375rem,2vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-[var(--text-on-light)] sm:p-10',
                WHY_US_GLASS
              )}
              {...rise(index * 0.08)}
            >
              {fact}
            </motion.p>
          ))}
        </div>
      </Container>
    </section>
  );
}
