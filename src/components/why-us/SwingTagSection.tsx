'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_SWING_TAG } from '@/content/why-us';
import { LabelTag } from './LabelTag';
import { useEnter, useRise, useScrollSway } from './shared';

// Bar widths for a decorative barcode, like the one on any swing tag.
const BARS = [
  2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 2, 1, 3, 1, 1, 2, 1,
];

function Barcode() {
  let x = 0;
  return (
    <svg aria-hidden="true" viewBox="0 0 96 22" className="h-6 w-[6.5rem] text-[#2a2f39]">
      {BARS.map((w, i) => {
        const bar =
          i % 2 === 0 ? (
            <rect key={i} x={x} y={0} width={w} height={22} fill="currentColor" />
          ) : null;
        x += w + 0.6;
        return bar;
      })}
    </svg>
  );
}

/** A heavy paper swing tag on a cord, with an eyelet, swaying as the page moves. */
function SwingTag() {
  const enter = useEnter();
  const sway = useScrollSway(4);
  const content = WHY_US_SWING_TAG;

  return (
    <motion.div
      className="relative flex justify-center pt-20"
      {...enter({ y: 36 }, { y: 0 }, { duration: 1.1, amount: 0.25 })}
    >
      <motion.div
        style={{ rotate: sway, transformOrigin: '50% 0%' }}
        className="relative w-[18.5rem] sm:w-[22rem]"
      >
        <div className="relative -rotate-2 [transform-origin:50%_1.6rem] sm:-rotate-[3.5deg]">
          {/* The cord, running up out of the eyelet */}
          <svg
            aria-hidden="true"
            viewBox="0 0 60 110"
            className="absolute bottom-[calc(100%-1.6rem)] left-1/2 h-[6.5rem] w-12 -translate-x-1/2 overflow-visible"
          >
            <path
              d="M30 110 C 18 78, 40 52, 26 0"
              fill="none"
              stroke="#a8946b"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <div className="[filter:drop-shadow(0_1px_1px_rgba(24,29,38,0.1))_drop-shadow(0_22px_26px_rgba(24,29,38,0.16))]">
            <div className="relative bg-[#fffdf8] px-7 pb-7 pt-14 [clip-path:polygon(16%_0,84%_0,100%_7%,100%_100%,0_100%,0_7%)] sm:px-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(24,29,38,0.012)_0_1px,transparent_1px_3px)]"
              />
              {/* Eyelet */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[1.05rem] size-[1.1rem] -translate-x-1/2 rounded-full bg-[var(--surface-sand)] shadow-[0_0_0_3px_#c7b083,0_0_0_4px_rgba(24,29,38,0.12),inset_0_1px_2px_rgba(24,29,38,0.25)]"
              />
              <p className="pl-[0.42em] text-center font-mono text-[0.72rem] uppercase tracking-[0.42em] text-[#2a2f39]">
                {content.tagBrand}
              </p>
              <dl className="mt-6">
                {content.fields.map((item) => (
                  <div
                    key={item.field}
                    className="grid gap-x-3 border-t border-[rgba(24,29,38,0.14)] py-4 sm:grid-cols-[4.75rem_1fr]"
                  >
                    <dt className="mb-1.5 font-mono sm:mb-0 sm:pt-[0.3rem] text-[0.62rem] uppercase tracking-[0.2em] text-[#6b7079]">
                      {item.field}
                    </dt>
                    <dd className="text-[1.0625rem] leading-[1.35] tracking-[-0.01em] text-[var(--text-on-light)]">
                      {item.value}
                    </dd>
                    <dd className="mt-1.5 sm:col-start-2 text-[0.84rem] leading-[1.5] text-[var(--text-body)]">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-[rgba(24,29,38,0.14)] pt-5">
                <Barcode />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SwingTagSection() {
  const rise = useRise();
  const content = WHY_US_SWING_TAG;

  return (
    <section
      id={content.id}
      aria-labelledby="swing-tag-heading"
      className="scroll-mt-20 overflow-hidden bg-[var(--surface-sand)] py-24 sm:py-32"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex justify-center lg:order-1 lg:col-span-5">
            <SwingTag />
          </div>
          <div className="order-first max-w-[34rem] lg:order-2 lg:col-span-6 lg:col-start-7">
            <LabelTag tone="on-sand">{content.tag}</LabelTag>
            <motion.h2
              id="swing-tag-heading"
              className="mt-7 text-[clamp(2.15rem,4.2vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[var(--text-on-light)]"
              {...rise(0)}
            >
              <span className="block">{content.headingLines[0]}</span>
              <span className="block text-[#6b7079]">{content.headingLines[1]}</span>
            </motion.h2>
            <motion.p
              className="mt-7 text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.55] text-[var(--text-body)]"
              {...rise(0.08)}
            >
              {content.body}
            </motion.p>
          </div>
        </div>
      </Container>
    </section>
  );
}
