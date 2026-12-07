'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_COMPOSITION } from '@/content/why-us';
import { LabelTag } from './LabelTag';
import {
  CARE_ORDER,
  CareSymbol,
  useEnter,
  LabelFold,
  SatinTexture,
  useRise,
  useScrollSway,
} from './shared';

/** A garment seam: the navy cloth a label is sewn into. */
export function Seam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 h-4 rounded-[2px] bg-[#232b3b] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_3px),repeating-linear-gradient(90deg,rgba(0,0,0,0.18)_0_1px,transparent_1px_2.5px)] shadow-[0_6px_14px_-6px_rgba(24,29,38,0.5)] ${className ?? ''}`}
    >
      <span className="absolute inset-x-3 bottom-[4px] h-px bg-[repeating-linear-gradient(90deg,rgba(233,222,198,0.75)_0_5px,transparent_5px_9px)]" />
    </div>
  );
}

/** A satin care label sewn into a seam, swaying a little as the page moves. */
function SatinLabel() {
  const enter = useEnter();
  const sway = useScrollSway();

  return (
    <motion.div
      className="relative flex flex-col items-center"
      {...enter({ y: 36 }, { y: 0 }, { duration: 1.1, amount: 0.3 })}
    >
      <Seam className="w-[min(23rem,82vw)]" />
      <motion.div
        style={{ rotate: sway, transformOrigin: '50% 0%' }}
        className="relative -mt-1 w-[16.75rem] sm:w-[19.5rem]"
      >
        <div className="rotate-[1.5deg] [transform-origin:50%_0%]">
          <div
            aria-hidden="true"
            className="absolute inset-x-3 bottom-[-18px] top-6 rounded-[4px] bg-[rgba(24,29,38,0.16)] blur-xl"
          />
          <div className="relative overflow-hidden bg-[#faf8f2] shadow-[inset_1px_0_0_rgba(24,29,38,0.06),inset_-1px_0_0_rgba(24,29,38,0.06),0_1px_2px_rgba(24,29,38,0.08)]">
            <SatinTexture />
            <LabelFold />
            <div className="relative px-6 pb-6 pt-6 text-center font-mono uppercase text-[#2a2f39]">
              <p className="pl-[0.42em] text-[0.75rem] tracking-[0.42em]">
                {WHY_US_COMPOSITION.labelBrand}
              </p>
              <dl className="mt-5">
                {WHY_US_COMPOSITION.parts.map((part) => (
                  <div
                    key={part.part}
                    className="border-t border-dashed border-[rgba(24,29,38,0.2)] py-4"
                  >
                    <dt className="text-[0.59rem] tracking-[0.24em] text-[#6b7079]">{part.part}</dt>
                    <dd className="mt-1.5 text-[0.84rem] tracking-[0.16em] sm:text-[0.9rem]">
                      {part.fibre}
                    </dd>
                    <dd className="mt-1.5 text-balance text-[0.59rem] tracking-[0.1em] text-[#6b7079] sm:tracking-[0.12em]">
                      {part.detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-dashed border-[rgba(24,29,38,0.2)] pt-5">
                <div className="flex items-center justify-center gap-3">
                  {CARE_ORDER.map((name) => (
                    <CareSymbol key={name} name={name} />
                  ))}
                </div>
                <p className="mt-4 text-[0.53rem] tracking-[0.24em] text-[#6b7079]">
                  {WHY_US_COMPOSITION.labelFootnote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CompositionSection() {
  const rise = useRise();
  const content = WHY_US_COMPOSITION;

  return (
    <section
      id={content.id}
      aria-labelledby="composition-heading"
      className="scroll-mt-20 overflow-hidden bg-[var(--surface-sand)] py-24 sm:py-32"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="max-w-[34rem] lg:col-span-6">
            <LabelTag tone="on-sand">{content.tag}</LabelTag>
            <motion.h2
              id="composition-heading"
              className="mt-7 text-[clamp(2.15rem,4.2vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[var(--text-on-light)]"
              {...rise(0)}
            >
              {content.heading}
            </motion.h2>
            <motion.p
              className="mt-7 text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-[var(--text-body)]"
              {...rise(0.08)}
            >
              {content.body}
            </motion.p>
            <motion.p
              className="mt-10 border-l border-[rgba(24,29,38,0.22)] pl-5 text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.3] tracking-[-0.025em] text-[var(--text-on-light)]"
              {...rise(0.16)}
            >
              <span className="block">{content.pullQuote[0]}</span>
              <span className="block text-[#6b7079]">{content.pullQuote[1]}</span>
            </motion.p>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:col-start-8">
            <SatinLabel />
          </div>
        </div>
      </Container>
    </section>
  );
}
