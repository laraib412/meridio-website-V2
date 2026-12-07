'use client';

import type { PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { WHY_US_HERO } from '@/content/why-us';
import { LabelTag } from './LabelTag';
import { EASE, usePrefersReducedMotion } from './shared';
import { WovenLabel } from './WovenLabel';

export function WhyUsHero() {
  const reduce = usePrefersReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 110, damping: 20, mass: 0.6 };
  const tiltX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);
  const tiltY = useSpring(useTransform(px, [0, 1], [-7, 7]), spring);
  const sheenX = useTransform(useSpring(px, spring), [0, 1], ['15%', '85%']);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  }

  function handlePointerLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <section
      aria-labelledby="why-us-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[var(--surface-light)] pb-28 pt-16 sm:pb-36 sm:pt-24"
    >
      <Container className="flex flex-col items-center text-center">
        <LabelTag>{WHY_US_HERO.eyebrow}</LabelTag>
        <h1
          id="why-us-heading"
          className="mt-7 text-[clamp(2.6rem,6.4vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em] text-[var(--text-on-light)]"
        >
          {WHY_US_HERO.headingLines.map((line, index) => (
            <motion.span
              key={line}
              className={index === 0 ? 'block' : 'block text-[#6b7079]'}
              initial={reduce ? false : { y: 22 }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.05 + index * 0.09, ease: EASE }}
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-7 max-w-[32ch] text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.5] text-[var(--text-body)]"
          initial={reduce ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.22, ease: EASE }}
        >
          {WHY_US_HERO.body}
        </motion.p>
        <div className="mt-16 flex w-full justify-center sm:mt-24">
          <WovenLabel
            name={WHY_US_HERO.labelName}
            line={WHY_US_HERO.labelLine}
            tiltX={tiltX}
            tiltY={tiltY}
            sheenX={sheenX}
          />
        </div>
      </Container>
    </section>
  );
}
