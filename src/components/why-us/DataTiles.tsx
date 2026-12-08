'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { RULE_DATA, type IdeaCheck } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { prefersReducedMotion, useStage } from './Stage';
import { t } from './type';

const { forecast, modes, sizes, depth } = RULE_DATA;
type Mode = keyof typeof modes;

const tileInk = 'text-[var(--tile-ink)]';
const tileGrey = 'text-[var(--tile-grey)]';

function lit(colour: readonly [string, string]): CSSProperties {
  return {
    backgroundImage: `radial-gradient(120% 100% at 30% 0%, rgb(255 255 255 / 0.3), transparent 60%), linear-gradient(180deg, ${colour[0]}, ${colour[1]})`,
  };
}

/** A tile on the studio floor. It sits in the dark until it's seen, then the lights come on. */
function Tile({
  lit: on = true,
  delay,
  className,
  children,
}: {
  lit?: boolean;
  delay: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-lit={on ? 'true' : 'false'}
      className={cn(
        'dl-tile relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8',
        className
      )}
      style={{ '--delay': `${delay * 280}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Guess or data: the switch on the two small tiles. Guess turns the lights off. */
function ModeSwitch({
  mode,
  onChange,
  label,
}: {
  mode: Mode;
  onChange: (mode: Mode) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="dl-switch inline-flex shrink-0 rounded-full p-1"
    >
      {(Object.keys(modes) as Mode[]).map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mode === m}
          onClick={() => onChange(m)}
          className={cn(
            'cursor-pointer rounded-full px-3.5 py-1.5 text-[0.9375rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tile-ink)]',
            mode === m
              ? 'bg-[var(--tile-ink)] text-[var(--tile-bg)]'
              : 'text-[var(--tile-grey)] hover:text-[var(--tile-ink)]'
          )}
        >
          {modes[m]}
        </button>
      ))}
    </div>
  );
}

/* ── Will it sell? Your idea, the season's interest, and where your drop lands ──────────────── */

const W = 200;
const H = 100;

function interest(idea: IdeaCheck, week: number) {
  const { base, height, peak, width } = idea.demand;
  return Math.min(1, base + height * Math.exp(-(((week - peak) / width) ** 2)));
}
const x = (week: number) => (week / forecast.weeks) * W;
const y = (v: number) => H - 6 - v * (H - 16);
function line(idea: IdeaCheck, from: number, to: number, offset = 0) {
  const pts: string[] = [];
  for (let w = from; w <= to + 1e-6; w += 0.5) {
    const spread = offset * (0.03 + 0.018 * Math.max(0, w - forecast.now));
    pts.push(`${x(w).toFixed(2)} ${y(interest(idea, w) + spread).toFixed(2)}`);
  }
  return pts;
}

function useInView<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.5,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

function ForecastTile({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const idea = forecast.ideas[index]!;

  // While it's on screen, it checks each idea in turn, until you pick one yourself.
  useEffect(() => {
    if (!auto || !inView || prefersReducedMotion()) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % forecast.ideas.length), 5200);
    return () => window.clearTimeout(id);
  }, [auto, inView, index]);

  const past = line(idea, 0, forecast.now);
  const ahead = line(idea, forecast.now, forecast.weeks);
  const upper = line(idea, forecast.now, forecast.weeks, 1);
  const lower = line(idea, forecast.now, forecast.weeks, -1).reverse();
  const all = [...past, ...ahead.slice(1)];
  const gradientId = `dl-fill-${index}`;

  return (
    <Tile delay={0} className={className}>
      <div ref={ref} className="flex flex-1 flex-col">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <h3 className={cn(t.title, tileInk)}>{forecast.title}</h3>
          <div role="group" aria-label={forecast.ideasLabel} className="flex flex-wrap gap-2">
            {forecast.ideas.map((item, i) => (
              <button
                key={item.idea}
                type="button"
                aria-pressed={i === index}
                onClick={() => {
                  setAuto(false);
                  setIndex(i);
                }}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[0.9375rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tile-ink)] sm:text-base',
                  i === index
                    ? 'border-transparent bg-[var(--tile-ink)] text-[var(--tile-bg)]'
                    : 'border-[var(--tile-rule)] bg-white/60 text-[var(--tile-ink)] hover:border-[var(--grey-400)]'
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full"
                  style={lit(item.colour)}
                />
                {item.idea}
              </button>
            ))}
          </div>
        </div>

        {/* The season: interest so far, the forecast with its margin, now, and your drop. */}
        <div
          aria-hidden="true"
          className="relative mt-8 h-[13rem] sm:h-[16rem] lg:mt-10 lg:h-auto lg:flex-1"
        >
          <svg
            key={index}
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={idea.colour[0]} stopOpacity="0.32" />
                <stop offset="1" stopColor={idea.colour[0]} stopOpacity="0" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              x2={W}
              y1={H - 6}
              y2={H - 6}
              stroke="var(--tile-rule)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="dl-fade"
              d={`M${all.join(' L')} L${W} ${H - 6} L0 ${H - 6} Z`}
              fill={`url(#${gradientId})`}
            />
            <path
              className="dl-fade"
              d={`M${upper.join(' L')} L${lower.join(' L')} Z`}
              fill={idea.colour[0]}
              opacity="0.16"
            />
            <path
              d={`M${past.join(' L')}`}
              className="dl-draw"
              fill="none"
              stroke={idea.colour[1]}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={`M${ahead.join(' L')}`}
              className="dl-fade"
              fill="none"
              stroke={idea.colour[1]}
              strokeWidth="3"
              strokeDasharray="2 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {[
            { at: forecast.now, label: forecast.nowLabel, strong: false },
            { at: forecast.drop, label: forecast.dropLabel, strong: true },
          ].map((mark) => (
            <span
              key={mark.label}
              className="absolute inset-y-0 border-l"
              style={{
                left: `${(mark.at / forecast.weeks) * 100}%`,
                borderColor: mark.strong ? 'var(--tile-ink)' : 'var(--tile-rule)',
                borderLeftStyle: mark.strong ? 'solid' : 'dashed',
              }}
            >
              <span
                className={cn(
                  'absolute -top-1 left-2 text-[0.9375rem] whitespace-nowrap sm:text-base',
                  mark.strong ? cn('font-medium', tileInk) : tileGrey
                )}
              >
                {mark.label}
              </span>
            </span>
          ))}
        </div>

        <div
          key={`v-${index}`}
          className="dl-swap mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-10"
        >
          <div aria-live="polite">
            <p className={cn(t.title, tileInk)}>{idea.verdict}</p>
            <p className={cn(t.body, tileGrey, 'mt-2 max-w-[34ch]')}>{idea.detail}</p>
          </div>
          <ul className="space-y-3.5">
            {idea.signals.map((signal) => (
              <li
                key={signal.label}
                className={cn(t.body, 'grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5')}
              >
                <span className={tileGrey}>{signal.label}</span>
                <span className={cn(tileInk, 'font-medium')}>{signal.word}</span>
                <span className="col-span-2 h-2 overflow-hidden rounded-full bg-[var(--tile-track)]">
                  <span
                    className="room-fill block h-full rounded-full"
                    style={{ width: `${signal.value * 100}%`, ...lit(idea.colour) }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Tile>
  );
}

/* ── Which sizes? An even split in the dark, or the curve that sells ──────────────────────── */

function SizesTile({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>('data');
  const values = sizes[mode].values;
  const max = 40;
  return (
    <Tile lit={mode === 'data'} delay={1} className={className}>
      <div className="flex items-start justify-between gap-4">
        <h3 className={cn(t.title, tileInk)}>{sizes.title}</h3>
        <ModeSwitch mode={mode} onChange={setMode} label={`${sizes.title} Guess or data`} />
      </div>
      <div
        aria-hidden="true"
        className="mt-8 grid h-40 grid-cols-5 items-end gap-2.5 sm:gap-3 lg:h-auto lg:min-h-32 lg:flex-1"
      >
        {sizes.labels.map((size, i) => (
          <div key={size} className="flex h-full flex-col justify-end">
            <span
              className={cn(
                'mb-1.5 text-center text-[0.9375rem] tabular-nums sm:text-base',
                tileGrey
              )}
            >
              {values[i]}%
            </span>
            <span
              className={cn(
                'dl-bar block rounded-[0.6rem]',
                mode === 'data' ? 'dl-bar-data' : 'dl-bar-guess'
              )}
              style={{ height: `${(values[i]! / max) * 100}%` }}
            />
            <span
              className={cn('mt-2 text-center text-[0.9375rem] font-medium sm:text-base', tileInk)}
            >
              {size}
            </span>
          </div>
        ))}
      </div>
      <p aria-live="polite" className={cn(t.body, tileGrey, 'mt-5')}>
        {sizes[mode].caption}
      </p>
    </Tile>
  );
}

/* ── How many? Everything up front, or less first and more of what sells ──────────────────── */

function stock(mode: Mode) {
  const plan = depth[mode];
  const pts: [number, number][] = [];
  let level: number = plan.start;
  for (let week = 0; week <= depth.weeks; week++) {
    if (week > 0) level -= plan.perWeek;
    if (plan.reorder && week === plan.reorder.week) {
      pts.push([week, level]);
      level += plan.reorder.amount;
    }
    pts.push([week, level]);
  }
  return { pts, left: level };
}

function DepthTile({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>('data');
  const plan = depth[mode];
  const { pts, left } = stock(mode);
  const top = depth.guess.start;
  const px = (week: number) => (week / depth.weeks) * W;
  const py = (units: number) => H - 4 - (units / top) * (H - 12);
  const d = pts
    .map(([w, u], i) => `${i ? 'L' : 'M'}${px(w).toFixed(2)} ${py(u).toFixed(2)}`)
    .join(' ');
  const end = pts[pts.length - 1]!;
  return (
    <Tile lit={mode === 'data'} delay={2} className={className}>
      <div className="flex items-start justify-between gap-4">
        <h3 className={cn(t.title, tileInk)}>{depth.title}</h3>
        <ModeSwitch mode={mode} onChange={setMode} label={`${depth.title} Guess or data`} />
      </div>
      <div aria-hidden="true" className="relative mt-8 h-40 lg:h-auto lg:min-h-32 lg:flex-1">
        <svg
          key={mode}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <path
            className="dl-fade"
            d={`${d} L${px(depth.weeks)} ${H - 4} L0 ${H - 4} Z`}
            fill={mode === 'data' ? 'url(#dl-depth-data)' : 'rgb(255 255 255 / 0.08)'}
          />
          <defs>
            <linearGradient id="dl-depth-data" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3f8a63" stopOpacity="0.35" />
              <stop offset="1" stopColor="#3f8a63" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={d}
            className="dl-draw"
            fill="none"
            stroke={mode === 'data' ? '#24573c' : '#a9a9b0'}
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {plan.reorder ? (
          <span
            className={cn(
              'dl-fade absolute -translate-x-1/2 text-[0.9375rem] font-medium whitespace-nowrap sm:text-base',
              tileInk
            )}
            style={{ left: `${(plan.reorder.week / depth.weeks) * 100}%`, top: 0 }}
          >
            {plan.reorder.label} +{plan.reorder.amount}
          </span>
        ) : null}
        <span
          className="dl-fade absolute size-3 -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{
            left: `${(end[0] / depth.weeks) * 100}%`,
            bottom: `${((H - py(end[1])) / H) * 100}%`,
            background: mode === 'data' ? '#24573c' : '#e4572e',
          }}
        />
      </div>
      <p className={cn(t.body, 'mt-5 flex items-baseline justify-between gap-4')}>
        <span aria-live="polite" className={tileGrey}>
          {plan.caption}
        </span>
        <span className={cn(tileInk, 'shrink-0 font-medium tabular-nums')}>
          {plan.leftLabel} {left.toLocaleString('en-GB')}
        </span>
      </p>
    </Tile>
  );
}

/** Rule 1's three tiles: dark until they're seen, then the lights come on, one after another. */
export function DataTiles() {
  const [ref, stage] = useStage<HTMLDivElement>(0.25);
  return (
    <div
      ref={ref}
      data-stage={stage}
      className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]"
    >
      <ForecastTile className="lg:col-span-8 lg:row-span-2" />
      <SizesTile className="lg:col-span-4" />
      <DepthTile className="lg:col-span-4" />
    </div>
  );
}
