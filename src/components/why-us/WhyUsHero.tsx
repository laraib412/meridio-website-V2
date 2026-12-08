'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { MaskedLines } from '@/components/ui/text-reveal-mask';
import { WHY_US_HERO, WHY_US_SECTIONS } from '@/content/why-us';
import { SectionMarker } from './SectionMarker';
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
    <section
      aria-labelledby="why-us-heading"
      className="bg-[var(--surface-light)] pb-20 pt-16 sm:pb-24 sm:pt-24 lg:pt-32"
    >
      <Container>
        <SectionMarker>{WHY_US_HERO.eyebrow}</SectionMarker>
        <h1
          id="why-us-heading"
          className="mt-8 text-[clamp(2.9rem,7.1vw,7.25rem)] font-normal leading-[0.98] tracking-[-0.058em] text-[var(--text-on-light)] sm:mt-10"
        >
          <MaskedLines
            lines={WHY_US_HERO.headingLines}
            lineClassName={(index) => (index === 1 ? 'text-[#80858e]' : undefined)}
          />
        </h1>

        <div className="mt-16 grid gap-10 border-t border-[rgba(24,29,38,0.1)] pt-8 sm:mt-20 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          <motion.p
            className="max-w-[30ch] text-[clamp(1.125rem,1.55vw,1.4rem)] leading-[1.45] tracking-[-0.012em] text-[var(--text-body)] lg:col-span-5"
            {...settle(0.35)}
          >
            {WHY_US_HERO.body}
          </motion.p>

          <motion.nav
            aria-label={WHY_US_HERO.contentsLabel}
            className="lg:col-span-6 lg:col-start-7"
            {...settle(0.45)}
          >
            <ol className="grid sm:grid-cols-2 sm:gap-x-8">
              {WHY_US_SECTIONS.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group flex items-baseline gap-3 border-b border-[rgba(24,29,38,0.08)] py-3.5 text-[0.98rem] text-[var(--text-on-light)] outline-offset-4 transition-colors hover:border-[rgba(24,29,38,0.3)]"
                  >
                    <span className="text-[0.8125rem] tabular-nums text-[#80858e]">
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
