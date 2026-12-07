'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_CARE } from '@/content/why-us';
import { LabelTag } from './LabelTag';
import { CareSymbol, LabelFold, SatinTexture, useEnter, useRise } from './shared';

/** The reverse of the label from Composition, enlarged: five care symbols, five promises. */
export function CareSection() {
  const enter = useEnter();
  const rise = useRise();
  const content = WHY_US_CARE;

  return (
    <section
      id={content.id}
      aria-labelledby="care-heading"
      className="scroll-mt-20 bg-[var(--surface-light)] py-24 sm:py-32"
    >
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <LabelTag>{content.tag}</LabelTag>
          <motion.h2
            id="care-heading"
            className="mt-7 text-balance text-[clamp(2.15rem,4.2vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[var(--text-on-light)]"
            {...rise(0)}
          >
            {content.heading}
          </motion.h2>
          <motion.p
            className="mt-6 max-w-[38ch] text-balance text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-[var(--text-body)]"
            {...rise(0.08)}
          >
            {content.intro}
          </motion.p>
        </div>

        <motion.div
          className="relative mx-auto mt-14 max-w-[60rem] sm:mt-20"
          {...enter({ y: 40 }, { y: 0 }, { duration: 1.1, amount: 0.15 })}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-[-24px] top-10 rounded-[6px] bg-[rgba(24,29,38,0.14)] blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[2px] bg-[#faf8f2] shadow-[inset_1px_0_0_rgba(24,29,38,0.06),inset_-1px_0_0_rgba(24,29,38,0.06),0_1px_2px_rgba(24,29,38,0.08)]">
            <SatinTexture />
            <LabelFold className="h-10" />
            <div className="relative px-5 pb-4 pt-8 sm:px-12 sm:pb-6 sm:pt-10">
              <p
                aria-hidden="true"
                className="pl-[0.42em] text-center font-mono text-[0.72rem] uppercase tracking-[0.42em] text-[#2a2f39]"
              >
                {content.labelHeader}
              </p>
              <ul className="mt-7 sm:mt-9">
                {content.instructions.map((item, index) => (
                  <li
                    key={item.instruction}
                    className="grid grid-cols-[2.75rem_1fr] items-center gap-x-4 gap-y-3 border-t border-dashed border-[rgba(24,29,38,0.2)] py-6 sm:grid-cols-[3.25rem_15rem_1fr] sm:gap-x-8 sm:py-7"
                  >
                    <CareSymbol
                      name={item.symbol}
                      size={44}
                      strokeWidth={0.95}
                      draw
                      delay={index * 0.06}
                      className="text-[#2a2f39]"
                    />
                    <h3 className="font-mono text-[0.78rem] font-normal uppercase leading-[1.5] tracking-[0.16em] text-[var(--text-on-light)]">
                      {item.instruction}
                    </h3>
                    <p className="col-span-2 text-[1rem] leading-[1.6] text-[var(--text-body)] sm:col-span-1">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
