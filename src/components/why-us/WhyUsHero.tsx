'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { MaskedLines } from '@/components/ui/text-reveal-mask';
import { WHY_US_HERO, WHY_US_SECTIONS } from '@/content/why-us';
import { SectionMarker, WHY_US_GLASS } from './SectionMarker';
import { cn } from '@/lib/cn';
import { EASE, usePrefersReducedMotion } from './shared';

/** Type-led opening: a very large two-line headline, then what's on the page as a contents list. */
export function WhyUsHero() {
  const reduce = usePrefersReducedMotion();
  const settle = (delay: number) => ({
    initial: reduce ? false : { y: 16 },
    animate: { y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section aria-labelledby="why-us-heading" className="pb-20 pt-16 sm:pb-24 sm:pt-24 lg:pt-32">
      <Container>
        <SectionMarker>{WHY_US_HERO.eyebrow}</SectionMarker>
        <h1
          id="why-us-heading"
          className="mt-8 text-[clamp(3rem,7.1vw,6.75rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[var(--text-on-light)] sm:mt-10"
        >
          <MaskedLines
            lines={WHY_US_HERO.headingLines}
            lineClassName={(index) =>
              index === 1 ? 'text-[var(--accent-text-on-light)]' : undefined
            }
          />
        </h1>

        <div className="mt-16 grid gap-10 sm:mt-20 lg:mt-24 lg:grid-cols-12 lg:items-start lg:gap-8">
          <motion.p
            className="max-w-[30ch] text-[clamp(1.1875rem,1.65vw,1.5rem)] font-medium leading-[1.4] tracking-[-0.02em] text-[var(--text-on-light)] lg:col-span-5 lg:pt-6"
            {...settle(0.35)}
          >
            {WHY_US_HERO.body}
          </motion.p>

          <motion.nav
            aria-label={WHY_US_HERO.contentsLabel}
            className={cn('rounded-[1.5rem] p-3 sm:p-4 lg:col-span-6 lg:col-start-7', WHY_US_GLASS)}
            {...settle(0.45)}
          >
            <ol className="grid gap-y-0.5 sm:grid-cols-2 sm:gap-x-2">
              {WHY_US_SECTIONS.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group flex items-baseline gap-3 rounded-[0.75rem] px-4 py-3.5 text-[0.98rem] font-medium text-[var(--text-on-light)] outline-offset-2 transition-colors duration-300 hover:bg-white"
                  >
                    <span className="font-mono text-[0.75rem] tabular-nums text-[var(--accent-text-on-light)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{section.label}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="ml-auto size-3.5 -translate-x-1 self-center text-[var(--text-on-light)] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        d="M8 3v10M3.5 8.5 8 13l4.5-4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ol>
          </motion.nav>
        </div>
      </Container>
    </section>
  );
}
