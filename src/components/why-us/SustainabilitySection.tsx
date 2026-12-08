'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { TextRevealMask } from '@/components/ui/text-reveal-mask';
import { WHY_US_SUSTAINABILITY } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { SectionMarkerFor, WHY_US_H2, WHY_US_LABEL } from './SectionMarker';
import { useEnter, usePrefersReducedMotion } from './shared';

// Unlit words stay readable: this slate passes 3:1 at this size even on the strongest blue of the glow.
const UNLIT = '#5a6680';
const LIT = '#181d26';

function LitWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, [UNLIT, LIT]);
  return <motion.span style={{ color }}>{word}</motion.span>;
}

/** A statement whose words light up in reading order as it scrolls through the screen. */
function ScrollLitText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 48%'] });
  const words = text.split(' ');

  if (reduce) {
    return (
      <p ref={ref} className={className} style={{ color: LIT }}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <span key={`${index}-${word}`}>
          <LitWord
            word={word}
            progress={scrollYProgress}
            range={[index / words.length, (index + 1) / words.length]}
          />
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </p>
  );
}

/** Sustainability: start with what's worth making, then make fewer samples and honest fibre choices. */
export function SustainabilitySection() {
  const enter = useEnter();
  const content = WHY_US_SUSTAINABILITY;

  return (
    <section
      id={content.id}
      aria-labelledby="sustainability-heading"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <Container>
        <SectionMarkerFor id={content.id} />
        <TextRevealMask
          as="h2"
          id="sustainability-heading"
          text={content.heading}
          className={cn(WHY_US_H2, 'mt-7 max-w-[16ch]')}
        />

        <ScrollLitText
          text={content.body}
          className="mt-14 max-w-[28ch] text-[clamp(1.875rem,3.5vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.04em] sm:mt-20 lg:ml-[calc(100%/12*5)]"
        />

        <ul className="mt-20 grid gap-10 sm:mt-28 md:grid-cols-3 md:gap-8">
          {content.fields.map((item, index) => (
            <li key={item.field}>
              <motion.span
                aria-hidden="true"
                className="block h-[2px] origin-left bg-[linear-gradient(90deg,var(--accent-text-on-light),rgba(27,97,201,0.15))]"
                {...enter(
                  { scaleX: 0 },
                  { scaleX: 1 },
                  { delay: index * 0.12, duration: 1.1, amount: 0.5 }
                )}
              />
              <p className={cn(WHY_US_LABEL, 'mt-5')}>{item.field}</p>
              <h3 className="mt-3 text-[clamp(1.625rem,2.2vw,2rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-[var(--text-on-light)]">
                {item.value}
              </h3>
              <p className="mt-3 max-w-[34ch] text-[1rem] leading-[1.6] text-[var(--text-body)]">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
