'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { Button } from '@/components/ui/Button';
import { RULE_OWNERSHIP } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { prefersReducedMotion, useStage } from './Stage';
import { grey, ink, t } from './type';

/** Where each stamp lands on the page, in order. Fixed, so server and browser agree. */
const SPOTS = [
  { x: 62, y: 70, r: -9 },
  { x: 30, y: 34, r: 7 },
  { x: 70, y: 22, r: -15 },
  { x: 26, y: 76, r: 12 },
  { x: 52, y: 48, r: -4 },
] as const;

const INK = '#d8441b';

/** Rubber-stamp ink: speckled where the rubber missed, a little uneven at the edges. */
function InkFilters() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {[3, 11, 23].map((seed, i) => (
          <filter key={seed} id={`stamp-ink-${i}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              seed={seed}
              result="grain"
            />
            <feColorMatrix
              in="grain"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4.2 0 0 0 3.05"
              result="holes"
            />
            <feComposite in="SourceGraphic" in2="holes" operator="in" result="speckled" />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="2"
              seed={seed + 1}
              result="wobble"
            />
            <feDisplacementMap in="speckled" in2="wobble" scale="4" />
          </filter>
        ))}
      </defs>
    </svg>
  );
}

function StampMark({ index, label }: { index: number; label: string }) {
  const spot = SPOTS[index % SPOTS.length]!;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 120"
      data-stamp
      className="stamp-mark absolute w-[46%] mix-blend-multiply"
      style={
        {
          left: `${spot.x}%`,
          top: `${spot.y}%`,
          '--stamp-r': `${spot.r}deg`,
        } as CSSProperties
      }
    >
      <g filter={`url(#stamp-ink-${index % 3})`} fill="none" stroke={INK}>
        <rect x="8" y="8" width="304" height="104" rx="16" strokeWidth="9" />
        <rect x="22" y="22" width="276" height="76" rx="8" strokeWidth="2.5" />
        <text
          x="160"
          y="83"
          textAnchor="middle"
          fill={INK}
          stroke="none"
          className="font-display"
          style={{ fontSize: 64, fontWeight: 600, letterSpacing: '0.12em' }}
        >
          {label.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}

/** The agreement, signed before anything starts, and a stamp you can keep bringing down. */
export function Stamp() {
  const [ref, stage] = useStage<HTMLDivElement>(0.5);
  const paperRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(1);
  const { paper, stamp, again } = RULE_OWNERSHIP;

  const stampAgain = () => {
    setCount((n) => Math.min(n + 1, SPOTS.length));
    const el = paperRef.current;
    if (el && typeof el.animate === 'function' && !prefersReducedMotion()) {
      el.animate(
        [
          { transform: 'none' },
          { transform: 'translateY(3px) scale(0.996)', offset: 0.35 },
          { transform: 'none' },
        ],
        { duration: 320, delay: 140, easing: 'ease-out' }
      );
    }
  };

  return (
    <div ref={ref} data-stage={stage}>
      <InkFilters />
      <div
        ref={paperRef}
        className="paper relative mx-auto max-w-[36rem] rotate-[-1.2deg] rounded-[0.5rem] px-7 pt-9 pb-10 sm:px-12 sm:pt-12 sm:pb-14"
      >
        <p className={cn(t.title, ink)}>{paper.title}</p>
        <ol className="mt-6 sm:mt-8">
          {paper.clauses.map((clause, i) => (
            <li
              key={clause}
              className={cn(
                t.lead,
                ink,
                'flex gap-4 border-t border-[var(--grey-200)] py-4 sm:py-5'
              )}
            >
              <span className={cn(grey, 'tabular-nums')}>{i + 1}.</span>
              <span>{clause}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 grid grid-cols-2 gap-6 sm:mt-10 sm:gap-10">
          {paper.signatures.map((name, i) => (
            <div key={name}>
              <svg
                aria-hidden="true"
                viewBox="0 0 200 60"
                className="h-12 w-full max-w-[11rem] text-[#24315a] sm:h-14"
              >
                <path
                  d={
                    i === 0
                      ? 'M6 44c10-26 20-36 26-30s-8 30-4 32 14-30 22-30-4 26 2 26 12-18 18-18 2 14 8 14 10-10 16-10 4 8 10 8 16-6 30-8'
                      : 'M10 40c8-4 14-22 22-22s-6 26 2 26 10-26 18-26-2 22 6 22 18-14 30-16'
                  }
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className={cn(t.body, grey, 'border-t border-[var(--grey-300)] pt-2')}>{name}</p>
            </div>
          ))}
        </div>
        {Array.from({ length: count }, (_, i) => (
          <StampMark key={i} index={i} label={stamp} />
        ))}
      </div>
      <div className="mt-12 flex justify-center lg:mt-14">
        <Button variant="outline-light" size="lg" onClick={stampAgain}>
          {again[Math.min(count - 1, again.length - 1)]}
        </Button>
      </div>
    </div>
  );
}
