'use client';

import type { CSSProperties } from 'react';
import { motion, type MotionValue, useMotionTemplate } from 'motion/react';
import { cn } from '@/lib/cn';
import { EASE, useEnter, usePrefersReducedMotion } from './shared';

// Fine grain so the label reads as cloth rather than a flat fill.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const TONES = {
  navy: {
    ground: 'bg-[#1c2231]',
    weave:
      'bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_3px),repeating-linear-gradient(90deg,rgba(0,0,0,0.2)_0_1px,transparent_1px_2.5px)]',
    bow: 'bg-[linear-gradient(180deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0)_38%,rgba(0,0,0,0.28)_100%)]',
    fold: 'bg-[rgba(0,0,0,0.24)]',
    thread: 'bg-[repeating-linear-gradient(0deg,#f1e8d3_0_1.4px,#d6c9ad_1.4px_2.4px)]',
    raise: '[filter:drop-shadow(0_1px_0_rgba(0,0,0,0.55))]',
    line: 'text-[rgba(239,229,207,0.66)]',
    stitch: 'bg-[repeating-linear-gradient(180deg,#e9dec6_0_6px,transparent_6px_11px)] opacity-80',
    sheen: 'rgba(255,255,255,0.14)',
    selvedge:
      'bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.12)_0_1px,transparent_1px_2px)]',
  },
  white: {
    ground: 'bg-[#f8fafd]',
    weave:
      'bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.7)_0_1px,transparent_1px_3px),repeating-linear-gradient(90deg,rgba(30,60,110,0.06)_0_1px,transparent_1px_2.5px)]',
    bow: 'bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0)_40%,rgba(30,60,110,0.12)_100%)]',
    fold: 'bg-[rgba(30,60,110,0.08)]',
    thread: 'bg-[repeating-linear-gradient(0deg,#1a3866_0_1.4px,#2f5596_1.4px_2.4px)]',
    raise: '[filter:drop-shadow(0_1px_0_rgba(255,255,255,0.8))]',
    line: 'text-[rgba(26,56,102,0.66)]',
    stitch: 'bg-[repeating-linear-gradient(180deg,#7f97c0_0_6px,transparent_6px_11px)] opacity-80',
    sheen: 'rgba(255,255,255,0.6)',
    selvedge: 'bg-[repeating-linear-gradient(90deg,rgba(30,60,110,0.1)_0_1px,transparent_1px_2px)]',
  },
} as const;

/** A stitched row along each folded end of the label. */
function Stitches({
  side,
  delay,
  className,
}: {
  side: 'left' | 'right';
  delay: number;
  className: string;
}) {
  const enter = useEnter();
  return (
    <motion.span
      aria-hidden="true"
      className={cn('absolute inset-y-[14%] w-[1.5px] origin-top', className)}
      style={{ [side]: '4.2%' } as CSSProperties}
      {...enter({ scaleY: 0 }, { scaleY: 1 }, { delay, duration: 1.1, amount: 0 })}
    />
  );
}

export interface WovenLabelProps {
  name: string;
  line: string;
  tone?: keyof typeof TONES;
  /** Spring the label into place when it first appears. */
  entrance?: boolean;
  /** Weave each letter in as it is added (for live typing). */
  weaveLetters?: boolean;
  /** Shown faintly while `name` is empty. */
  emptyName?: string;
  tiltX?: MotionValue<number>;
  tiltY?: MotionValue<number>;
  sheenX?: MotionValue<string>;
  className?: string;
}

/** A woven brand label: folded, stitched ends, thread texture and raised woven lettering. */
export function WovenLabel({
  name,
  line,
  tone = 'navy',
  entrance = true,
  weaveLetters = false,
  emptyName,
  tiltX,
  tiltY,
  sheenX,
  className,
}: WovenLabelProps) {
  const reduce = usePrefersReducedMotion();
  const t = TONES[tone];
  const sheen = useMotionTemplate`radial-gradient(120% 140% at ${sheenX ?? '50%'} 0%, ${t.sheen}, rgba(255,255,255,0) 55%)`;
  const shown = name || emptyName || '';
  const isEmpty = !name && Boolean(emptyName);
  // Long names shrink to stay inside the label.
  const fit = Math.min(1, 9 / Math.max(shown.length, 1));

  return (
    <div
      aria-hidden="true"
      className={cn('relative w-[min(40rem,86vw)] [perspective:1400px]', className)}
    >
      <div className="absolute inset-x-[12%] -bottom-10 h-10 rounded-[50%] bg-[rgba(24,29,38,0.2)] blur-2xl" />

      <motion.div
        initial={entrance && !reduce ? { y: 44, rotate: -9 } : false}
        animate={{ y: 0, rotate: -3 }}
        transition={{ type: 'spring', stiffness: 60, damping: 15, mass: 1.1, delay: 0.25 }}
        style={{ rotateX: tiltX ?? 0, rotateY: tiltY ?? 0, transformStyle: 'preserve-3d' }}
        className={cn(
          'relative aspect-[3.25/1] w-full rounded-[3px] shadow-[0_1px_1px_rgba(24,29,38,0.14),0_22px_44px_-18px_rgba(24,29,38,0.45),0_50px_90px_-40px_rgba(24,29,38,0.35)]',
          t.ground
        )}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[3px]">
          <div className={cn('absolute inset-0', t.weave)} />
          <div
            className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
            style={{ backgroundImage: GRAIN }}
          />
          <div className={cn('absolute inset-0', t.bow)} />
          <motion.div className="absolute inset-0" style={{ backgroundImage: sheen }} />
          <div
            className={cn(
              'absolute inset-x-0 top-0 h-[5px] shadow-[0_1px_0_rgba(0,0,0,0.25)]',
              t.selvedge
            )}
          />
          <div
            className={cn(
              'absolute inset-x-0 bottom-0 h-[5px] shadow-[0_-1px_0_rgba(0,0,0,0.25)]',
              t.selvedge
            )}
          />
          <div
            className={cn(
              'absolute inset-y-0 left-0 w-[8.5%] shadow-[inset_-1px_0_0_rgba(255,255,255,0.08),2px_0_6px_rgba(0,0,0,0.18)]',
              t.fold
            )}
          />
          <div
            className={cn(
              'absolute inset-y-0 right-0 w-[8.5%] shadow-[inset_1px_0_0_rgba(255,255,255,0.08),-2px_0_6px_rgba(0,0,0,0.18)]',
              t.fold
            )}
          />
        </div>
        <Stitches side="left" delay={0.7} className={t.stitch} />
        <Stitches side="right" delay={0.85} className={t.stitch} />

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-[0.9em] text-[clamp(0.55rem,1.15vw,0.75rem)]">
          <span
            className={cn(
              'flex whitespace-pre pl-[0.42em] font-medium uppercase leading-none tracking-[0.42em] transition-opacity duration-300',
              isEmpty && 'opacity-40'
            )}
            style={{ fontSize: `calc(clamp(1.45rem, 4vw, 2.9rem) * ${fit})` }}
          >
            {weaveLetters && !isEmpty ? (
              [...shown].map((ch, i) => (
                <motion.span
                  key={`${i}-${ch}`}
                  className={cn('bg-clip-text text-transparent', t.thread, t.raise)}
                  initial={reduce ? false : { y: -5, opacity: 0, filter: 'blur(3px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  {ch}
                </motion.span>
              ))
            ) : (
              <span className={cn('bg-clip-text text-transparent', t.thread, t.raise)}>
                {shown}
              </span>
            )}
          </span>
          <span
            className={cn(
              'pl-[0.26em] font-mono uppercase leading-none tracking-[0.26em] sm:pl-[0.34em] sm:tracking-[0.34em]',
              t.line
            )}
          >
            {line}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
