'use client';

import { motion, useInView } from 'motion/react';
import { type CSSProperties, useRef, useState } from 'react';
import { EASE, usePrefersReducedMotion } from './shared';

/** True once the element is well into view (or straight away with reduced motion). */
function usePlay(amount = 0.45) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduce = usePrefersReducedMotion();
  return { ref, play: inView || reduce, reduce };
}

/* -------------------------------------------------------------------------------------------------
 * Fashion: a fan of fabric swatches cut with pinking shears.
 * -----------------------------------------------------------------------------------------------*/

const SWATCH_W = 132;
const SWATCH_H = 168;

/** A clip-path polygon with a zigzag on every edge, like a swatch cut with pinking shears. */
function pinkedEdge(w: number, h: number, tooth = 7, depth = 4.5) {
  const points: string[] = [];
  for (let x = 0; x <= w; x += tooth) points.push(`${x}px ${(x / tooth) % 2 ? depth : 0}px`);
  for (let y = 0; y <= h; y += tooth) points.push(`${(y / tooth) % 2 ? w - depth : w}px ${y}px`);
  for (let x = w; x >= 0; x -= tooth) points.push(`${x}px ${(x / tooth) % 2 ? h - depth : h}px`);
  for (let y = h; y >= 0; y -= tooth) points.push(`${(y / tooth) % 2 ? depth : 0}px ${y}px`);
  return `polygon(${points.join(',')})`;
}

const PINKED = pinkedEdge(SWATCH_W, SWATCH_H);

const SWATCHES: { name: string; ground: string; weave: string }[] = [
  {
    name: 'Poplin',
    ground: '#eef2f8',
    weave:
      'repeating-linear-gradient(0deg,rgba(255,255,255,0.6) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(30,50,90,0.06) 0 1px,transparent 1px 4px)',
  },
  {
    name: 'Oxford',
    ground: '#9db7da',
    weave:
      'repeating-linear-gradient(0deg,rgba(255,255,255,0.18) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(20,40,80,0.12) 0 1px,transparent 1px 3px)',
  },
  {
    name: 'Flannel',
    ground: '#5c6472',
    weave:
      'repeating-linear-gradient(45deg,rgba(255,255,255,0.08) 0 2px,transparent 2px 6px),repeating-linear-gradient(-45deg,rgba(255,255,255,0.06) 0 2px,transparent 2px 6px)',
  },
  {
    name: 'Denim',
    ground: '#26344f',
    weave: 'repeating-linear-gradient(-58deg,rgba(255,255,255,0.15) 0 1px,transparent 1px 4px)',
  },
];

export function SwatchFan() {
  const { ref, play } = usePlay(0.5);
  const [hovered, setHovered] = useState(false);
  const centre = (SWATCHES.length - 1) / 2;
  const state = hovered && play ? 'spread' : play ? 'fanned' : 'rest';

  return (
    <div
      ref={ref}
      className="relative h-[15.5rem] sm:h-[17rem]"
      aria-hidden="true"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {SWATCHES.map((swatch, index) => {
        const c = index - centre;
        return (
          <motion.div
            key={swatch.name}
            className="absolute bottom-7 left-1/2 origin-bottom [filter:drop-shadow(0_1px_1px_rgba(24,29,38,0.12))_drop-shadow(0_14px_18px_rgba(24,29,38,0.14))]"
            style={{ width: SWATCH_W, height: SWATCH_H, marginLeft: -SWATCH_W / 2 }}
            variants={{
              rest: { x: c * 6, rotate: c * 1.5, y: 0 },
              fanned: { x: c * 58, rotate: c * 7, y: Math.abs(c) * 7 },
              spread: { x: c * 74, rotate: c * 10, y: Math.abs(c) * 11 },
            }}
            initial={false}
            animate={state}
            transition={{
              duration: hovered ? 0.6 : 1.1,
              delay: hovered ? 0 : 0.1 + index * 0.05,
              ease: EASE,
            }}
          >
            <div
              className="relative size-full"
              style={
                {
                  clipPath: PINKED,
                  backgroundColor: swatch.ground,
                  backgroundImage: swatch.weave,
                } as CSSProperties
              }
            >
              <span className="absolute bottom-3 left-3 bg-[#fffdf8] px-1.5 py-[3px] text-[0.625rem] leading-none tracking-[0.01em] text-[#2a2f39] shadow-[0_1px_1px_rgba(24,29,38,0.12)]">
                {swatch.name}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * Data: demand so far, and the forecast beyond today.
 * -----------------------------------------------------------------------------------------------*/

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

export function DemandChart() {
  const { ref, play, reduce } = usePlay(0.5);
  const t = (duration: number, delay = 0) => ({
    duration: reduce ? 0 : duration,
    delay: reduce ? 0 : delay,
    ease: EASE,
  });

  return (
    <div ref={ref} className="px-7 pb-6" aria-hidden="true">
      <div className="mb-3 flex items-center gap-5 text-[0.75rem] text-[#5d626b]">
        <span className="flex items-center gap-2">
          <span className="h-[2px] w-4 rounded-full bg-[var(--text-on-light)]" />
          Interest
        </span>
        <span className="flex items-center gap-2">
          <span className="w-4 border-t-2 border-dashed border-[var(--accent-text-on-light)]" />
          Forecast
        </span>
      </div>
      <svg viewBox="0 0 420 214" className="w-full overflow-visible">
        <defs>
          <clipPath id="why-us-forecast-clip">
            <motion.rect
              x={262}
              y={0}
              height={200}
              initial={false}
              animate={{ width: play ? 160 : 0 }}
              transition={t(1, 1.2)}
            />
          </clipPath>
        </defs>
        {[30, 80, 130, 180].map((y) => (
          <line key={y} x1={0} x2={420} y1={y} y2={y} stroke="rgba(24,29,38,0.07)" />
        ))}
        <line
          x1={262}
          x2={262}
          y1={18}
          y2={180}
          stroke="rgba(24,29,38,0.22)"
          strokeDasharray="2 4"
        />
        <text x={268} y={26} className="fill-[#5d626b] text-[10px]">
          Today
        </text>
        <motion.path
          d="M8 156 C 40 150, 62 134, 96 140 S 148 126, 176 112 S 228 98, 262 82"
          fill="none"
          stroke="var(--text-on-light)"
          strokeWidth={2}
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: play ? 1 : 0 }}
          transition={t(1.3, 0.1)}
        />
        <g clipPath="url(#why-us-forecast-clip)">
          <path
            d="M262 82 C 292 62, 322 58, 352 40 S 396 22, 412 18 L 412 70 C 396 74, 372 78, 352 80 S 292 96, 262 82 Z"
            fill="rgba(27,97,201,0.08)"
          />
          <path
            d="M262 82 C 292 72, 322 70, 352 58 S 396 44, 412 40"
            fill="none"
            stroke="var(--accent-text-on-light)"
            strokeWidth={2}
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
        </g>
        <motion.circle
          cx={262}
          cy={82}
          r={4.5}
          fill="var(--surface-light)"
          stroke="var(--text-on-light)"
          strokeWidth={2}
          initial={false}
          animate={{ scale: play ? 1 : 0 }}
          transition={t(0.4, 1.25)}
        />
        <motion.circle
          cx={412}
          cy={40}
          r={4}
          fill="var(--accent-text-on-light)"
          initial={false}
          animate={{ scale: play ? 1 : 0 }}
          transition={t(0.4, 2.1)}
        />
        {MONTHS.map((month, index) => (
          <text
            key={month}
            x={8 + index * 80.8}
            y={208}
            textAnchor={index === 0 ? 'start' : index === MONTHS.length - 1 ? 'end' : 'middle'}
            className="fill-[#5d626b] text-[10px]"
          >
            {month}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * Technology: a jacket drawn as a virtual sample, measured and scanned.
 * -----------------------------------------------------------------------------------------------*/

const JACKET_OUTLINE =
  'M128 30 C 140 38, 160 38, 172 30 L 205 40 L 262 150 L 246 158 L 200 94 L 204 212 L 96 212 L 100 94 L 54 158 L 38 150 L 95 40 Z';
const JACKET_DETAILS = [
  'M128 30 L 142 92 L 150 102',
  'M172 30 L 158 92 L 150 102',
  'M150 102 L 150 212',
  'M112 164 h 24',
  'M164 164 h 24',
];

export function VirtualSample() {
  const { ref, play, reduce } = usePlay(0.5);
  const t = (duration: number, delay = 0) => ({
    duration: reduce ? 0 : duration,
    delay: reduce ? 0 : delay,
    ease: EASE,
  });
  const draw = { pathLength: play ? 1 : 0 };

  return (
    <div ref={ref} className="relative px-7 pb-6" aria-hidden="true">
      <span className="absolute right-7 top-0 rounded-full border border-[rgba(24,29,38,0.12)] bg-white/85 px-2.5 py-1 text-[0.6875rem] leading-none text-[var(--text-on-light-muted)]">
        Virtual sample
      </span>
      <svg viewBox="0 0 300 232" className="mx-auto mt-4 w-full max-w-[22rem] overflow-visible">
        <motion.path
          d={JACKET_OUTLINE}
          fill="rgba(219,234,254,0.6)"
          stroke="var(--text-on-light)"
          strokeWidth={1.4}
          strokeLinejoin="round"
          initial={false}
          animate={draw}
          transition={t(1.6)}
        />
        {JACKET_DETAILS.map((d, index) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="var(--text-on-light)"
            strokeWidth={1.1}
            strokeLinecap="round"
            initial={false}
            animate={draw}
            transition={t(0.6, 1.1 + index * 0.08)}
          />
        ))}
        {[128, 156, 184].map((cy, index) => (
          <motion.circle
            key={cy}
            cx={150}
            cy={cy}
            r={2.6}
            fill="var(--text-on-light)"
            initial={false}
            animate={{ scale: play ? 1 : 0 }}
            transition={t(0.3, 1.5 + index * 0.08)}
          />
        ))}
        {/* Measurements */}
        <motion.g
          stroke="var(--accent-text-on-light)"
          strokeWidth={1.1}
          initial={false}
          animate={{ opacity: play ? 1 : 0 }}
          transition={t(0.5, 1.8)}
        >
          <path d="M100 112 H 200 M100 107 v10 M200 107 v10" />
          <path d="M282 40 V 212 M277 40 h10 M277 212 h10" />
        </motion.g>
        <motion.g
          className="fill-[var(--accent-text-on-light)] text-[10px]"
          initial={false}
          animate={{ opacity: play ? 1 : 0 }}
          transition={t(0.5, 1.9)}
        >
          <text
            x={150}
            y={104}
            textAnchor="middle"
            stroke="#fff"
            strokeWidth={3}
            strokeLinejoin="round"
            paintOrder="stroke"
          >
            Chest
          </text>
          <text x={292} y={130} transform="rotate(90 292 130)" textAnchor="middle">
            Length
          </text>
        </motion.g>
        {/* One pass of the scanner once the drawing is done. */}
        {!reduce ? (
          <motion.g
            initial={false}
            animate={play ? { y: [0, 196], opacity: [0, 1, 1, 0] } : { y: 0, opacity: 0 }}
            transition={{ duration: 1.8, delay: 2.2, ease: 'easeInOut' }}
          >
            <rect x={20} y={16} width={260} height={18} fill="url(#why-us-scan)" />
            <line
              x1={20}
              x2={280}
              y1={34}
              y2={34}
              stroke="var(--accent-text-on-light)"
              strokeWidth={1}
            />
          </motion.g>
        ) : null}
        <defs>
          <linearGradient id="why-us-scan" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(27,97,201,0)" />
            <stop offset="100%" stopColor="rgba(27,97,201,0.12)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
