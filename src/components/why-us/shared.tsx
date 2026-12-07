'use client';

import {
  motion,
  type TargetAndTransition,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The visitor's reduced-motion setting, read only after hydration. The server can't know it, so the
 * first client render has to match the server's; anything already moving then settles at once.
 */
export function usePrefersReducedMotion() {
  const reduce = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated && reduce === true;
}

/**
 * Props that move something from `from` to `to` as it scrolls into view. With reduced motion it is
 * simply set at `to`, including when that preference only becomes known after the server render.
 */
export function useEnter() {
  const reduce = usePrefersReducedMotion();
  return (
    from: TargetAndTransition,
    to: TargetAndTransition,
    {
      delay = 0,
      duration = 0.9,
      amount = 0.4,
    }: { delay?: number; duration?: number; amount?: number } = {}
  ) =>
    reduce
      ? { initial: false as const, animate: to, transition: { duration: 0 } }
      : {
          initial: from,
          whileInView: to,
          viewport: { once: true, amount },
          transition: { duration, delay, ease: EASE },
        };
}

/** Text glides up a little as it enters. It is never hidden: no opacity change, nothing waits on the animation. */
export function useRise() {
  const enter = useEnter();
  return (delay = 0) => enter({ y: 18 }, { y: 0 }, { delay });
}

/** A small swing driven by how fast the page is scrolling, for objects that hang (labels, tags). */
export function useScrollSway(strength = 3) {
  const reduce = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const sway = useSpring(
    useTransform(velocity, [-2400, 0, 2400], [strength, 0, -strength], { clamp: true }),
    { stiffness: 70, damping: 11, mass: 0.7 }
  );
  return reduce ? 0 : sway;
}

/** Satin: fine warp lines and a soft diagonal sheen over an off-white ground. */
export function SatinTexture() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(24,29,38,0.022)_0_1px,transparent_1px_3px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,0)_28%,rgba(255,255,255,0.85)_44%,rgba(255,255,255,0)_60%)]"
      />
    </>
  );
}

/** The folded, stitched top edge of a sewn-in label. */
export function LabelFold({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative h-8 bg-[#efeadf] shadow-[0_3px_6px_-3px_rgba(24,29,38,0.22)]',
        className
      )}
    >
      <span className="absolute inset-x-4 bottom-2 h-px bg-[repeating-linear-gradient(90deg,rgba(24,29,38,0.38)_0_4px,transparent_4px_7px)]" />
    </div>
  );
}

export type CareSymbolName = 'wash' | 'no-bleach' | 'no-tumble' | 'iron' | 'dry-clean';

type Shape =
  | { kind: 'path'; d: string }
  | { kind: 'circle'; cx: number; cy: number; r: number }
  | { kind: 'rect'; x: number; y: number; width: number; height: number }
  | { kind: 'dot'; cx: number; cy: number };

const SYMBOLS: Record<CareSymbolName, readonly Shape[]> = {
  wash: [
    { kind: 'path', d: 'M3 8l2.2 11h13.6L21 8' },
    { kind: 'path', d: 'M3 8c1.5 1.4 3 1.4 4.5 0s3-1.4 4.5 0 3 1.4 4.5 0 3-1.4 4.5 0' },
    { kind: 'dot', cx: 12, cy: 14.2 },
  ],
  'no-bleach': [
    { kind: 'path', d: 'M12 4.5l8.5 15h-17z' },
    { kind: 'path', d: 'M5 5.5l14 14M19 5.5l-14 14' },
  ],
  'no-tumble': [
    { kind: 'rect', x: 4, y: 4, width: 16, height: 16 },
    { kind: 'circle', cx: 12, cy: 12, r: 5.5 },
    { kind: 'path', d: 'M4 4l16 16M20 4L4 20' },
  ],
  iron: [
    { kind: 'path', d: 'M20.5 17.5h-17l2.3-6.5h9.2c3 0 5.5 2.5 5.5 5.5z' },
    { kind: 'path', d: 'M8.6 11l1-3.2h6.4' },
    { kind: 'dot', cx: 12.5, cy: 14.4 },
  ],
  'dry-clean': [
    { kind: 'circle', cx: 12, cy: 12, r: 8 },
    { kind: 'path', d: 'M10.2 16V8.2h2.4a2.1 2.1 0 010 4.2h-2.4' },
  ],
};

/**
 * A care symbol drawn as fine line work. With `draw`, the strokes draw themselves in once
 * the symbol scrolls into view.
 */
export function CareSymbol({
  name,
  size = 18,
  strokeWidth = 1.15,
  draw = false,
  delay = 0,
  className,
}: {
  name: CareSymbolName;
  size?: number;
  strokeWidth?: number;
  draw?: boolean;
  delay?: number;
  className?: string;
}) {
  const enter = useEnter();
  const stroke = (i: number) =>
    draw
      ? enter({ pathLength: 0 }, { pathLength: 1 }, { delay: delay + i * 0.18, amount: 0.3 })
      : {};
  const dot = (i: number) =>
    draw
      ? enter(
          { scale: 0 },
          { scale: 1 },
          { delay: delay + i * 0.18 + 0.3, duration: 0.4, amount: 0.3 }
        )
      : {};

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {SYMBOLS[name].map((shape, i) => {
        switch (shape.kind) {
          case 'path':
            return <motion.path key={i} d={shape.d} {...stroke(i)} />;
          case 'circle':
            return <motion.circle key={i} cx={shape.cx} cy={shape.cy} r={shape.r} {...stroke(i)} />;
          case 'rect':
            return (
              <motion.rect
                key={i}
                x={shape.x}
                y={shape.y}
                width={shape.width}
                height={shape.height}
                {...stroke(i)}
              />
            );
          case 'dot':
            return (
              <motion.circle
                key={i}
                cx={shape.cx}
                cy={shape.cy}
                r={0.9}
                fill="currentColor"
                stroke="none"
                style={{ transformOrigin: `${shape.cx}px ${shape.cy}px` }}
                {...dot(i)}
              />
            );
        }
      })}
    </svg>
  );
}

export const CARE_ORDER: readonly CareSymbolName[] = [
  'wash',
  'no-bleach',
  'no-tumble',
  'iron',
  'dry-clean',
];
