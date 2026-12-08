'use client';

/**
 * Adapted from "Scroll 01" by felipemenezes098 on 21st.dev
 * https://21st.dev/@felipemenezes098/components/scroll-01
 *
 * Steps scroll past while one visual stays pinned and changes to match the step in the middle of the
 * screen. Changes from the original:
 * - The pinned side takes any React node (here, small product-style cards), not only images.
 * - Text never fades out: steps that aren't current dim to a muted colour and stay readable.
 * - The pinned side follows the steps instead of leading them, and sits on the right.
 * - On phones, each step simply shows its visual underneath it.
 */

import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { type ReactNode, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

export interface ScrollStoryStep {
  id: string;
  /** The step's own text. `active` is true while it is the step in the middle of the screen. */
  render: (active: boolean) => ReactNode;
  /** The visual shown while this step is current. Decorative: the step text carries the meaning. */
  media: (active: boolean) => ReactNode;
}

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

function Step({
  step,
  index,
  active,
  onActive,
}: {
  step: ScrollStoryStep;
  index: number;
  active: boolean;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // Progress runs 0 → 1 while the step crosses the middle band of the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 58%', 'end 42%'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (value > 0 && value < 1) onActive(index);
  });

  return (
    <li ref={ref} aria-current={active ? 'step' : undefined}>
      {step.render(active)}
    </li>
  );
}

export function ScrollStory({
  steps,
  label,
  mediaClassName,
}: {
  steps: readonly ScrollStoryStep[];
  /** Accessible name for the list of steps. */
  label: string;
  /** Classes for the pinned panel behind the visuals. */
  mediaClassName?: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Phones and small tablets: one step after another, each with its visual. */}
      <ol aria-label={label} className="space-y-14 lg:hidden">
        {steps.map((step) => (
          <li key={step.id} className="space-y-6">
            {step.render(true)}
            <div aria-hidden="true" className={cn('rounded-[1.25rem] p-5 sm:p-8', mediaClassName)}>
              {step.media(true)}
            </div>
          </li>
        ))}
      </ol>

      {/* Desktop: the steps scroll, the visual stays pinned. */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8">
        <ol aria-label={label} className="col-span-5 space-y-[26vh] py-[24vh]">
          {steps.map((step, index) => (
            <Step
              key={step.id}
              step={step}
              index={index}
              active={active === index}
              onActive={setActive}
            />
          ))}
        </ol>
        <div className="col-span-7 col-start-6">
          <div
            aria-hidden="true"
            className={cn(
              'sticky top-[max(6.5rem,calc(50vh-17rem))] h-[34rem] overflow-hidden rounded-[1.5rem]',
              mediaClassName
            )}
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className="absolute inset-0 flex items-center justify-center p-10"
                initial={false}
                animate={{
                  opacity: active === index ? 1 : 0,
                  y: active === index ? 0 : index < active ? -18 : 18,
                  scale: active === index ? 1 : 0.985,
                }}
                transition={{ duration: 0.6, ease: EXPO_OUT }}
                style={{ pointerEvents: active === index ? 'auto' : 'none' }}
              >
                {step.media(active === index)}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
