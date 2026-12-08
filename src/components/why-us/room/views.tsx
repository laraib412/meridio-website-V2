'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ROOM } from '@/content/client-room';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '../Stage';
import { Avatar, lit, person, ui } from './parts';

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

/* ── Overview: where it stands, what's next, what's waiting on you ─────────────────────────── */

export function OverviewView() {
  const { overview } = ROOM;
  return (
    <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-5 lg:col-span-8 lg:gap-6">
        <div className="room-in" style={stagger(0)}>
          <div className="flex items-baseline gap-3">
            <span className={cn(ui.big, 'text-[3.25rem] leading-none sm:text-[4rem]')}>
              {overview.progress}%
            </span>
            <span className={ui.label}>done</span>
          </div>
          <div className="mt-4 flex gap-1.5">
            {overview.phases.map((phase) => (
              <div key={phase.name} className="min-w-0 flex-1">
                <div className="h-2.5 overflow-hidden rounded-full bg-[var(--grey-100)]">
                  <div
                    className={cn(
                      'room-fill h-full rounded-full',
                      phase.state === 'done' && 'w-full bg-[var(--text-on-light)]',
                      phase.state === 'now' && 'room-now w-[55%]'
                    )}
                  />
                </div>
                <p
                  className={cn(
                    ui.label,
                    'mt-2',
                    phase.state === 'now'
                      ? 'font-medium whitespace-nowrap text-[var(--text-on-light)]'
                      : 'invisible truncate sm:visible'
                  )}
                >
                  {phase.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        <dl className="room-in grid grid-cols-2 gap-3 lg:grid-cols-4" style={stagger(1)}>
          {overview.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[var(--grey-50)] px-4 py-3.5">
              <dt className={ui.label}>{stat.label}</dt>
              <dd className={cn(ui.value, 'mt-1')}>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div
          className="room-in flex items-center justify-between gap-4 rounded-2xl border border-[#f3c9b9] bg-[#fdf3ef] px-4 py-3.5 sm:px-5"
          style={stagger(2)}
        >
          <div className="flex items-center gap-3">
            <Avatar who="you" size="sm" />
            <div>
              <p className={ui.label}>{overview.waiting.label}</p>
              <p className={ui.value}>{overview.waiting.value}</p>
            </div>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              ui.base,
              'hidden shrink-0 rounded-full bg-[var(--text-on-light)] px-4 py-2 font-medium text-white sm:inline-flex'
            )}
          >
            Choose
          </span>
        </div>

        <ul className="room-in hidden grid-cols-4 gap-3 sm:grid" style={stagger(3)}>
          {overview.team.map((member) => (
            <li key={member.who} className="flex min-w-0 items-start gap-2.5">
              <Avatar who={member.who} size="sm" />
              <p className="min-w-0">
                <span className={cn(ui.base, 'block font-medium text-[var(--text-on-light)]')}>
                  {person(member.who).label}
                </span>
                <span className={cn(ui.label, 'block')}>{member.on}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="room-in lg:col-span-4" style={stagger(4)}>
        <p className={cn(ui.label, 'font-medium')}>Activity</p>
        <ul className="mt-3 space-y-4">
          {overview.activity.map((item, i) => (
            <li key={item.text} className={cn(ui.base, 'flex gap-3', i > 0 && 'hidden sm:flex')}>
              <Avatar who={item.who} size="sm" />
              <p className="min-w-0 flex-1 text-[var(--grey-600)]">
                {item.who === 'auto' ? (
                  item.text
                ) : (
                  <>
                    <span className="font-medium text-[var(--text-on-light)]">
                      {person(item.who).label}
                    </span>{' '}
                    {item.text}
                  </>
                )}
              </p>
              <span className={cn(ui.label, 'shrink-0 tabular-nums')}>{item.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── Timeline: every step, today, and a slip that arrives with its fix ─────────────────────── */

export function TimelineView() {
  const { timeline } = ROOM;
  const span = timeline.months.length;
  const pct = (v: number) => `${(v / span) * 100}%`;
  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-[6.25rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)]">
        <div />
        <div className="grid" style={{ gridTemplateColumns: `repeat(${span}, 1fr)` }}>
          {timeline.months.map((m) => (
            <span key={m} className={cn(ui.label, 'border-l border-[var(--grey-200)] pb-2 pl-2')}>
              {m}
            </span>
          ))}
        </div>
      </div>
      <div className="relative grid grid-cols-[6.25rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)]">
        <div className="contents">
          {timeline.rows.map((row, i) => (
            <div key={row.name} className="contents">
              <span className={cn(ui.base, 'truncate py-2 pr-3 text-[var(--text-on-light)]')}>
                {row.name}
              </span>
              <span className="relative border-l border-[var(--grey-200)]">
                <span
                  className={cn(
                    'room-bar absolute top-1/2 h-6 -translate-y-1/2 rounded-full',
                    row.state === 'done' && 'room-bar-done',
                    row.state === 'now' && 'room-bar-now',
                    row.state === 'next' && 'room-bar-next'
                  )}
                  style={{ left: pct(row.start), width: pct(row.end - row.start), ...stagger(i) }}
                />
                {'slip' in row ? (
                  <span
                    className="room-slip absolute top-1/2 h-6 -translate-y-1/2 rounded-r-full"
                    style={{ left: pct(row.end), width: pct(row.slip) }}
                  />
                ) : null}
              </span>
            </div>
          ))}
        </div>
        {/* Today, and the ship date. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[6.25rem] right-0 sm:left-[9rem]"
        >
          <span
            className="absolute inset-y-0 w-0.5 rounded-full bg-[var(--light)]"
            style={{ left: pct(timeline.today) }}
          />
          <span
            className="absolute -top-1 size-2.5 -translate-x-1/2 rounded-full bg-[var(--light)]"
            style={{ left: `calc(${pct(timeline.today)} + 1px)` }}
          />
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--grey-200)] pt-4">
        <span className={cn(ui.label, 'flex items-center gap-2')}>
          <span className="size-2.5 rounded-full bg-[var(--light)]" /> Today
        </span>
        <span className={cn(ui.value, 'flex items-center gap-2')}>
          <span className="size-3 rotate-45 rounded-[2px] bg-[var(--text-on-light)]" />
          {timeline.ship.label}
        </span>
      </div>
      <div
        className="room-in mt-auto flex gap-3 rounded-2xl bg-[#fff6e3] px-4 py-3.5 sm:px-5"
        style={stagger(9)}
      >
        <Avatar who="production" size="sm" />
        <p className={cn(ui.base, 'text-[var(--text-on-light)]')}>{timeline.note}</p>
      </div>
    </div>
  );
}

/* ── Moodboard: colour, cloth and one line that sets the tone ──────────────────────────────── */

const WEAVES: Record<string, (c: string) => CSSProperties> = {
  twill: (c) => ({
    backgroundColor: c,
    backgroundImage: `repeating-linear-gradient(135deg, rgb(255 255 255 / 0.12) 0 2px, transparent 2px 6px), radial-gradient(120% 90% at 30% 0%, rgb(255 255 255 / 0.25), transparent 60%)`,
  }),
  rib: (c) => ({
    backgroundColor: c,
    backgroundImage: `repeating-linear-gradient(90deg, rgb(0 0 0 / 0.1) 0 3px, rgb(255 255 255 / 0.5) 3px 5px, transparent 5px 9px), radial-gradient(120% 90% at 30% 0%, rgb(255 255 255 / 0.5), transparent 60%)`,
  }),
  herringbone: (c) => ({
    backgroundColor: c,
    backgroundImage: `repeating-linear-gradient(45deg, rgb(255 255 255 / 0.13) 0 2px, transparent 2px 7px), repeating-linear-gradient(-45deg, rgb(255 255 255 / 0.13) 0 2px, transparent 2px 7px), radial-gradient(120% 90% at 30% 0%, rgb(255 255 255 / 0.2), transparent 60%)`,
  }),
};

export function MoodboardView() {
  const { moodboard } = ROOM;
  return (
    <div className="grid h-full grid-cols-3 grid-rows-[auto_auto_1fr] gap-3 sm:grid-rows-[auto_1fr] sm:gap-4">
      <div
        className="room-in col-span-3 flex items-end rounded-2xl bg-[var(--grey-50)] p-5 sm:col-span-1 sm:p-6"
        style={stagger(0)}
      >
        <p className={cn(ui.big, 'text-[1.75rem] leading-[1.05] sm:text-[2.125rem]')}>
          {moodboard.line}
        </p>
      </div>
      <div className="col-span-3 grid grid-cols-4 gap-2.5 sm:col-span-2 sm:gap-3">
        {moodboard.colours.map((swatch, i) => (
          <div key={swatch.name} className="room-in" style={stagger(i + 1)}>
            <div
              className="h-20 rounded-2xl shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_10px_20px_-14px_rgb(24_29_38/0.5)] sm:h-32 lg:h-36"
              style={lit(swatch.colour)}
            />
            <p className={cn(ui.label, 'mt-2')}>{swatch.name}</p>
          </div>
        ))}
      </div>
      {moodboard.fabrics.map((fabric, i) => (
        <div key={fabric.name} className="room-in relative flex flex-col" style={stagger(i + 5)}>
          <div
            className="min-h-24 flex-1 rounded-2xl shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_12px_24px_-16px_rgb(24_29_38/0.6)]"
            style={WEAVES[fabric.weave]!(fabric.colour)}
          />
          <p className={cn(ui.label, 'mt-2 flex justify-between gap-2')}>
            <span className="truncate">{fabric.name}</span>
            <span className="hidden shrink-0 items-center gap-1 sm:flex">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 fill-[var(--light)]">
                <path d="M8 14s-5.5-3.4-5.5-7.2A3 3 0 0 1 8 4.6a3 3 0 0 1 5.5 2.2C13.5 10.6 8 14 8 14Z" />
              </svg>
              {fabric.likes}
            </span>
          </p>
          {i === 0 ? (
            <div
              className="room-pop absolute top-3 left-3 hidden items-center gap-2 rounded-full bg-white py-1 pr-3.5 pl-1 shadow-[0_6px_18px_-8px_rgb(24_29_38/0.45)] sm:flex"
              style={stagger(8)}
            >
              <Avatar who={moodboard.comment.who} size="sm" />
              <span className={cn(ui.base, 'font-medium text-[var(--text-on-light)]')}>
                {moodboard.comment.text}
              </span>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/* ── Whiteboard: thinking out loud, together, with people's cursors moving about ───────────── */

/** Where the notes sit on a phone, where the board is narrow and tall. */
const NOTE_PHONE = [
  { x: 4, y: 4 },
  { x: 52, y: 7 },
  { x: 6, y: 33 },
  { x: 50, y: 37 },
] as const;

const NOTE_TONES: Record<string, string> = {
  yellow: 'bg-[#fff1a8]',
  blue: 'bg-[#d9e8ff]',
  green: 'bg-[#d8f2df]',
  pink: 'bg-[#ffe0dc]',
};

function Cursor({ who, className }: { who: 'design' | 'you'; className: string }) {
  const p = person(who);
  return (
    <span aria-hidden="true" className={cn('absolute z-20 flex items-start', className)}>
      <svg viewBox="0 0 20 20" className="size-5 drop-shadow-[0_2px_3px_rgb(24_29_38/0.3)]">
        <path d="M3 2l13 7-6 1.6L7.4 17z" fill={p.colour[1]} stroke="white" strokeWidth="1.5" />
      </svg>
      <span
        className="mt-3 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-medium text-white"
        style={lit(p.colour)}
      >
        {p.label}
      </span>
    </span>
  );
}

export function WhiteboardView() {
  const { whiteboard } = ROOM;
  const total = whiteboard.vote.options.reduce((n, o) => n + o.votes, 0);
  return (
    <div className="room-dots relative h-full overflow-hidden rounded-2xl bg-[var(--grey-50)]">
      <svg
        aria-hidden="true"
        className="absolute inset-0 hidden h-full w-full sm:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M24 22 C 34 22, 34 14, 42 14 M24 26 C 30 44, 18 50, 22 58 M30 20 C 52 30, 58 26, 72 26"
          fill="none"
          stroke="#a2a2a8"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {whiteboard.notes.map((note, i) => (
        <div
          key={note.text}
          className={cn(
            'room-note absolute top-[var(--y-m)] left-[var(--x-m)] w-[44%] p-3.5 sm:top-[var(--y)] sm:left-[var(--x)] sm:w-[25%] sm:p-4',
            NOTE_TONES[note.tone],
            i === 1 && 'room-note-drag'
          )}
          style={
            {
              '--x': `${note.x}%`,
              '--y': `${note.y}%`,
              '--x-m': `${NOTE_PHONE[i]!.x}%`,
              '--y-m': `${NOTE_PHONE[i]!.y}%`,
              '--tilt': `${note.tilt}deg`,
              ...stagger(i),
            } as CSSProperties
          }
        >
          <p className={cn(ui.base, 'font-medium text-[var(--text-on-light)] sm:text-base')}>
            {note.text}
          </p>
          {i === 1 ? <Cursor who="design" className="room-cursor-a" /> : null}
        </div>
      ))}
      <div
        className="room-note absolute right-[5%] bottom-[8%] w-[52%] bg-white p-4 sm:w-[34%]"
        style={{ '--tilt': '0deg', ...stagger(4) } as CSSProperties}
      >
        <p className={cn(ui.value)}>{whiteboard.vote.question}</p>
        <ul className="mt-3 space-y-2">
          {whiteboard.vote.options.map((option) => (
            <li key={option.label} className={cn(ui.base, 'flex items-center gap-3')}>
              <span className="w-12 shrink-0 text-[var(--grey-600)]">{option.label}</span>
              <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--grey-100)]">
                <span
                  className="room-fill block h-full rounded-full bg-[var(--text-on-light)]"
                  style={{ width: `${(option.votes / total) * 100}%` }}
                />
              </span>
              <span className="w-4 text-right tabular-nums">{option.votes}</span>
            </li>
          ))}
        </ul>
      </div>
      <Cursor who="you" className="room-cursor-b" />
    </div>
  );
}

/* ── Messages: one thread, updates before you ask, and a draft that deletes itself ─────────── */

export function MessagesView() {
  const { messages } = ROOM;
  const [draft, setDraft] = useState('');
  const [arrived, setArrived] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setArrived(true);
      setSettled(true);
      return;
    }
    const timers: number[] = [];
    const text = messages.draft;
    for (let i = 1; i <= text.length; i++) {
      timers.push(window.setTimeout(() => setDraft(text.slice(0, i)), 500 + i * 55));
    }
    const typed = 500 + text.length * 55;
    timers.push(window.setTimeout(() => setArrived(true), typed + 500));
    for (let i = text.length - 1; i >= 0; i--) {
      timers.push(
        window.setTimeout(() => setDraft(text.slice(0, i)), typed + 1500 + (text.length - i) * 22)
      );
    }
    timers.push(window.setTimeout(() => setSettled(true), typed + 1600 + text.length * 22));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [messages.draft]);

  const thread = arrived ? [...messages.thread, messages.incoming] : messages.thread;

  return (
    <div className="flex h-full flex-col">
      <ul className="flex min-h-0 flex-1 flex-col justify-end gap-5 overflow-hidden">
        {thread.map((m, i) => (
          <li
            key={m.text}
            className={cn('flex gap-3', i === messages.thread.length ? 'room-pop' : 'room-in')}
            style={stagger(i)}
          >
            <Avatar who={m.who} />
            <div className="min-w-0 flex-1">
              <p className={cn(ui.label, 'flex gap-2')}>
                <span className="font-medium text-[var(--text-on-light)]">
                  {person(m.who).label}
                </span>
                <span className="tabular-nums">{m.when}</span>
              </p>
              <p
                className={cn(
                  ui.base,
                  'mt-1 max-w-[46ch] text-[var(--text-on-light)] sm:text-base',
                  m.who === 'you' && 'inline-block rounded-2xl bg-[#fdf0eb] px-3.5 py-2'
                )}
              >
                {m.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[var(--grey-200)] px-4 py-3">
        <Avatar who="you" size="sm" />
        <p className={cn(ui.base, 'min-w-0 flex-1 truncate sm:text-base')}>
          {draft ? (
            <span className="text-[var(--text-on-light)]">
              {draft}
              <span className="room-caret ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.15em] bg-[var(--text-on-light)]" />
            </span>
          ) : (
            <span className={cn('text-[var(--grey-600)]', settled && 'room-in')}>
              {settled ? messages.empty : ' '}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

/* ── Report: written by the workspace, every Friday, with the numbers that matter ──────────── */

function Sparkline({ values }: { values: readonly number[] }) {
  const w = 160;
  const h = 48;
  const max = 100;
  const points = values.map((v, i) => [(i / (values.length - 1)) * w, h - (v / max) * h] as const);
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const last = points[points.length - 1]!;
  return (
    <svg aria-hidden="true" viewBox={`-4 -4 ${w + 8} ${h + 8}`} className="h-12 w-40">
      <path d={`${d} L${w} ${h} L0 ${h} Z`} fill="url(#room-spark)" opacity="0.25" />
      <defs>
        <linearGradient id="room-spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22a35a" />
          <stop offset="1" stopColor="#22a35a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={d}
        pathLength={1}
        className="room-draw"
        fill="none"
        stroke="#17703f"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last[0]} cy={last[1]} r="4" fill="#17703f" />
    </svg>
  );
}

export function ReportView() {
  const { report } = ROOM;
  return (
    <div className="grid h-full grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-5 lg:col-span-7">
        <div className="room-in flex items-start justify-between gap-4" style={stagger(0)}>
          <div>
            <p className={cn(ui.big, 'text-[1.5rem] leading-tight sm:text-[1.75rem]')}>
              {report.title}
            </p>
            <p className={cn(ui.label, 'mt-1')}>{report.sent}</p>
          </div>
          <span className="hidden sm:block">
            <Sparkline values={report.progress} />
          </span>
        </div>
        <dl className="room-in grid grid-cols-3 gap-2.5 sm:gap-3" style={stagger(1)}>
          {report.numbers.map((n) => (
            <div key={n.label} className="rounded-2xl bg-[var(--grey-50)] px-3.5 py-3 sm:px-4">
              <dt className={ui.label}>{n.label}</dt>
              <dd className={cn(ui.value, 'mt-0.5 sm:text-[1.25rem]')}>{n.value}</dd>
              <dd className={cn(ui.label, 'mt-0.5 hidden sm:block')}>{n.change}</dd>
            </div>
          ))}
        </dl>
        <div className="room-in hidden gap-4 sm:grid sm:grid-cols-2" style={stagger(2)}>
          {report.sections.slice(0, 2).map((section) => (
            <div key={section.heading}>
              <p className={cn(ui.label, 'font-medium text-[var(--text-on-light)]')}>
                {section.heading}
              </p>
              <ul className="mt-1.5 space-y-1">
                {section.items.map((item, i) => (
                  <li
                    key={item}
                    className={cn(
                      ui.base,
                      'text-[var(--grey-600)]',
                      i > 1 && 'hidden sm:list-item'
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="room-in flex flex-col gap-3 lg:col-span-5" style={stagger(3)}>
        <p className={cn(ui.label, 'font-medium text-[var(--text-on-light)]')}>Runs on its own</p>
        <ul className="space-y-2.5">
          {report.automations.map((rule) => {
            const [when, then] = rule.split(': ');
            return (
              <li
                key={rule}
                className="flex items-center gap-4 rounded-2xl border border-[var(--grey-200)] px-4 py-3"
              >
                <p className={cn(ui.base, 'min-w-0 flex-1')}>
                  <span className="font-medium text-[var(--text-on-light)]">{when}.</span>{' '}
                  <span className="text-[var(--grey-600)]">
                    {then!.charAt(0).toUpperCase() + then!.slice(1)}
                  </span>
                </p>
                <span
                  aria-hidden="true"
                  className="relative h-6 w-10 shrink-0 rounded-full bg-[#22a35a] shadow-[inset_0_1px_2px_rgb(0_0_0/0.2)]"
                >
                  <span className="absolute top-0.5 right-0.5 size-5 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.3)]" />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
