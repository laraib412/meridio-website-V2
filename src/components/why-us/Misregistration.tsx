'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { RULE_CHECKS } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from './Stage';
import { grey, ink, t } from './type';

/**
 * Print colours, layered with multiply so they mix like ink. Black is the approved sample and
 * never moves; the other three start out of line and come into register as you scroll.
 */
const PLATES = [
  { id: 'c', colour: '#00a7e8', dx: -0.05, dy: 0.025 },
  { id: 'm', colour: '#e8178a', dx: 0.045, dy: -0.03 },
  { id: 'y', colour: '#ffd400', dx: 0.03, dy: 0.05 },
  { id: 'k', colour: '#181d26', dx: 0, dy: 0 },
] as const;

/** The flagged letter's own slip, on the magenta plate, until it's fixed. */
const SLIP = { dx: 0.035, dy: 0.022 };

type Check = 'off' | 'flagged' | 'fixed';

export function Misregistration() {
  const { word, flaggedLetter, flag } = RULE_CHECKS;
  const letters = Array.from(word);
  const wrapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLSpanElement>(null);
  const [check, setCheck] = useState<Check>('fixed');
  const [ring, setRing] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  // Find the flagged letter, so the pen ring can be drawn around it.
  useEffect(() => {
    const wrap = wrapRef.current;
    const letter = letterRef.current;
    if (!wrap || !letter) return;
    const measure = () => {
      const a = wrap.getBoundingClientRect();
      const b = letter.getBoundingClientRect();
      if (!b.width) return;
      setRing({ x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Scroll brings the plates into register. At the end, one letter is still off: flag, then fix.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || prefersReducedMotion()) return;
    let frame = 0;
    let done = false;
    const timers: number[] = [];
    const update = () => {
      frame = 0;
      const box = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.95 - box.top) / (vh * 0.45)));
      wrap.style.setProperty('--register', p.toFixed(3));
      if (p >= 1 && !done) {
        // In register for good: stop listening, then flag the one letter still out, and fix it.
        done = true;
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        timers.push(window.setTimeout(() => setCheck('flagged'), 250));
        timers.push(window.setTimeout(() => setCheck('fixed'), 1700));
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const box = wrap.getBoundingClientRect();
    if (box.top > window.innerHeight * 0.4) {
      setCheck('off');
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const slipped = check !== 'fixed';

  return (
    <figure data-check={check}>
      <div
        ref={wrapRef}
        aria-hidden="true"
        className="relative font-display text-[clamp(5rem,19vw,17rem)] leading-[0.95] font-medium tracking-[-0.05em] whitespace-nowrap select-none"
        style={{ '--register': 1 } as CSSProperties}
      >
        <span className="invisible">{word}</span>
        {PLATES.map((plate) => (
          <span
            key={plate.id}
            data-plate={plate.id}
            className="absolute inset-0 mix-blend-multiply"
            style={{
              color: plate.colour,
              transform: `translate(calc(${plate.dx}em * (1 - var(--register))), calc(${plate.dy}em * (1 - var(--register))))`,
            }}
          >
            {letters.map((letter, i) => (
              <span
                key={i}
                ref={plate.id === 'k' && i === flaggedLetter ? letterRef : undefined}
                className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)]"
                style={
                  plate.id === 'm' && i === flaggedLetter && slipped
                    ? { transform: `translate(${SLIP.dx}em, ${SLIP.dy}em)` }
                    : undefined
                }
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
        {ring ? (
          <svg
            className="check-ring pointer-events-none absolute overflow-visible"
            style={{
              left: ring.x - ring.w * 0.32,
              top: ring.y + ring.h * 0.1,
              width: ring.w * 1.64,
              height: ring.h * 0.9,
            }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M58 6C30 2 6 20 5 50s22 46 48 45 44-20 42-48S70 2 40 8"
              pathLength={1}
              fill="none"
              stroke="#e4572e"
              strokeWidth={3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        ) : null}
      </div>
      <figcaption className={cn(t.lead, 'check-note mt-8 flex flex-wrap gap-x-2 lg:mt-10')}>
        <span className={ink}>{flag.split('. ')[0]}.</span>
        <span className={cn(grey, 'check-fixed')}>{flag.split('. ')[1]}</span>
      </figcaption>
    </figure>
  );
}
