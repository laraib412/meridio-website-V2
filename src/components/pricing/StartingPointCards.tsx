'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { cn } from '@/lib/cn';
import { requestEnquiryStage } from '@/lib/enquiry/stage-selection';

export interface StartingPoint {
  id: 'launch' | 'grow' | 'scale';
  name: string;
  question: string;
  description: string;
  bestFor: string;
}

/**
 * Stage colours match the homepage "Start where you are" cards (WaysToWorkSection),
 * so a visitor who clicks "Explore Grow" lands on the same mint card here.
 * Each stage also gets a fan of swatch chips: one range, then two, then several.
 */
const stageStyles = {
  launch: {
    surface: 'bg-[#e8f0fc]',
    chips: [{ tone: '#8fb0e6', x: 0, rotate: 8 }],
  },
  grow: {
    surface: 'bg-[#cff3ed]',
    chips: [
      { tone: '#7fcfbd', x: -7, rotate: -11 },
      { tone: '#3f9a85', x: 7, rotate: 11 },
    ],
  },
  scale: {
    surface: 'bg-[#f7ead7]',
    chips: [
      { tone: '#f2bd8a', x: -13, rotate: -19 },
      { tone: '#de9156', x: 0, rotate: 0 },
      { tone: '#b5602f', x: 13, rotate: 19 },
    ],
  },
} as const;

const SPREAD = 1.35;

function SwatchFan({ chips }: { chips: (typeof stageStyles)[StartingPoint['id']]['chips'] }) {
  return (
    <div aria-hidden="true" className="relative h-[3.6rem] w-24 shrink-0">
      {chips.map((chip, index) => {
        const variants: Variants = {
          rest: { x: 0, rotate: 0, y: 0 },
          fanned: {
            x: chip.x,
            rotate: chip.rotate,
            y: 0,
            transition: { type: 'spring', stiffness: 240, damping: 18, delay: index * 0.07 },
          },
          spread: {
            x: chip.x * SPREAD,
            rotate: chip.rotate * SPREAD,
            y: -3,
            transition: { type: 'spring', stiffness: 330, damping: 23 },
          },
        };
        return (
          <motion.span
            key={chip.tone}
            variants={variants}
            style={{ zIndex: index }}
            className="absolute bottom-0 left-1/2 -ml-[18px] block h-[3.3rem] w-9 origin-bottom rounded-[7px] border border-black/[0.06] bg-white p-1 shadow-[0_3px_10px_rgba(20,28,36,0.16)]"
          >
            <span className="block h-[60%] rounded-[4px]" style={{ background: chip.tone }} />
            <span className="mt-[5px] block h-[2px] w-3/5 rounded-full bg-black/15" />
            <span className="mt-[3px] block h-[2px] w-2/5 rounded-full bg-black/10" />
          </motion.span>
        );
      })}
    </div>
  );
}

export function StartingPointCards({ points }: { points: readonly StartingPoint[] }) {
  const reducedMotion = useReducedMotion();
  const [targetId, setTargetId] = useState<string | null>(null);

  // Highlight the stage a visitor arrived for (/pricing#grow from the homepage or nav).
  useEffect(() => {
    const readHash = () => setTargetId(window.location.hash.slice(1) || null);
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {points.map((point, index) => {
        const stage = stageStyles[point.id];
        const cardVariants: Variants = {
          rest: { y: 60 },
          fanned: {
            y: 0,
            transition: {
              delay: reducedMotion ? 0 : index * 0.18,
              duration: reducedMotion ? 0 : 0.65,
              ease: 'easeInOut',
              when: 'beforeChildren',
            },
          },
          spread: { y: 0 },
        };
        // The anchor lives on a wrapper that never moves, so /pricing#grow scrolls to the
        // card's resting position rather than its offset entrance position.
        return (
          <div id={point.id} key={point.id} className="scroll-mt-28">
            <motion.article
              data-target={targetId === point.id ? 'true' : undefined}
              variants={cardVariants}
              initial={reducedMotion ? 'fanned' : 'rest'}
              whileInView="fanned"
              whileHover="spread"
              viewport={{ once: true, amount: 0.15 }}
              className={cn(
                'flex h-full flex-col rounded-[1.5rem] border border-black/[0.07] p-7 shadow-[0_2px_8px_rgba(20,28,36,0.07)] transition-shadow duration-500 xl:p-9',
                'data-[target=true]:shadow-[0_0_0_2px_#ffffff,0_0_0_4px_var(--text-on-light),0_14px_34px_rgba(20,28,36,0.14)]',
                stage.surface
              )}
            >
              <div className="flex items-end justify-between gap-4">
                <p className="inline-flex min-h-8 items-center rounded-lg bg-[var(--text-on-light)] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-white shadow-[0_2px_4px_rgba(20,28,36,0.12)]">
                  {point.name}
                </p>
                <SwatchFan chips={stage.chips} />
              </div>
              <h3 className="mt-8 text-2xl font-medium text-[var(--text-on-light)]">
                {point.question}
              </h3>
              <p className="mt-4 leading-relaxed text-[var(--text-body)]">{point.description}</p>
              <div className="mt-auto pt-8">
                <p className="rounded-2xl bg-white/75 p-5 text-sm leading-relaxed text-[var(--text-on-light-muted)] shadow-[0_2px_5px_rgba(20,28,36,0.06)]">
                  Best for: {point.bestFor}
                </p>
              </div>
              {/* Same sliding-arrow pill as the homepage "Explore Launch" buttons. */}
              <a
                href="#enquiry"
                onClick={() => requestEnquiryStage(point.id)}
                className="group relative mt-6 inline-flex h-12 w-fit max-w-full items-center overflow-hidden rounded-full bg-white py-1 pr-14 pl-6 text-sm font-semibold text-[var(--text-on-light)] shadow-[0_2px_5px_rgba(20,28,36,0.09)] transition-[padding,box-shadow] duration-500 ease-in-out hover:pr-6 hover:pl-14 hover:shadow-[0_5px_16px_rgba(20,28,36,0.14)] focus-visible:pr-6 focus-visible:pl-14 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)]"
              >
                <span className="relative z-10 whitespace-nowrap">
                  Talk to us about {point.name}
                </span>
                <span className="absolute right-1 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--text-on-light)] text-white transition-[right,transform] duration-500 ease-in-out group-hover:right-[calc(100%-44px)] group-hover:rotate-45 group-focus-visible:right-[calc(100%-44px)] group-focus-visible:rotate-45">
                  <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
                </span>
              </a>
            </motion.article>
          </div>
        );
      })}
    </div>
  );
}
