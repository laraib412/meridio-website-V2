'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useStage } from '@/components/why-us/Stage';
import { grey, ink, t } from '@/components/why-us/type';
import { lit } from '@/components/why-us/room/parts';
import { GROW_WEEK } from '@/content/pricing';
import { cn } from '@/lib/cn';
import { Switch } from './parts';

type Mode = 'alone' | 'together';

/** The tallest the chart goes, in hours: room for the week that doesn't fit. */
const TOP = 53;
const pct = (hours: number) => `${(hours / TOP) * 100}%`;

const CREATIVE: readonly [string, string] = ['#4a5d9c', '#26346a'];
const FOLLOW_UP: readonly [string, string] = ['#f0bf45', '#c98f12'];
const ROOM: readonly [string, string] = ['#3f8a63', '#24573c'];

/** Where each task sits: which column, and how far up its stack. */
function layout(mode: Mode) {
  const height = { you: 0, meridio: 0 };
  return GROW_WEEK.tasks.map((task) => {
    const column = mode === 'alone' ? 'you' : task.withMeridio;
    const bottom = height[column];
    height[column] += task.hours;
    return { ...task, column, bottom };
  });
}

const youTotal = GROW_WEEK.tasks
  .filter((task) => task.withMeridio === 'you')
  .reduce((sum, task) => sum + task.hours, 0);
const allTotal = GROW_WEEK.tasks.reduce((sum, task) => sum + task.hours, 0);

/**
 * Grow: your team's week, stacked against the hours in it. Alone, it spills over the top.
 * With Meridio, the follow-up moves across and your team gets room to create.
 */
export function TeamWeek() {
  const [ref, stage] = useStage<HTMLDivElement>(0.4);
  const [mode, setMode] = useState<Mode>('together');
  const touched = useRef(false);

  // Off screen it waits in the overstuffed week; once seen, the follow-up moves across.
  useEffect(() => {
    if (stage === 'armed') setMode('alone');
    if (stage !== 'play') return;
    const id = window.setTimeout(() => {
      if (!touched.current) setMode('together');
    }, 1700);
    return () => window.clearTimeout(id);
  }, [stage]);

  const blocks = layout(mode);
  const { capacity } = GROW_WEEK;
  const alone = mode === 'alone';

  return (
    <div
      ref={ref}
      className="rounded-[2rem] bg-white p-5 shadow-[0_1px_0_var(--grey-200)] sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <h3 className={cn(t.title, ink)}>{GROW_WEEK.title}</h3>
        <Switch
          label={GROW_WEEK.switchLabel}
          options={[
            { value: 'alone', label: GROW_WEEK.modes.alone },
            { value: 'together', label: GROW_WEEK.modes.together },
          ]}
          value={mode}
          onChange={(next) => {
            touched.current = true;
            setMode(next);
          }}
        />
      </div>

      <div className="mt-8 grid gap-y-8 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-7">
          <div aria-hidden="true" className="relative h-[27rem] sm:h-[28rem] lg:h-[30rem]">
            {/* Room to create, in your column, once the follow-up has moved. */}
            <div
              className="wk-room absolute left-0 flex w-[47%] items-center justify-center rounded-[0.9rem]"
              data-on={!alone}
              style={{
                bottom: pct(youTotal),
                height: pct(capacity - youTotal),
                ...({ '--room': ROOM[0] } as CSSProperties),
              }}
            >
              <span
                className={cn(ink, 'px-3 text-center text-[0.9375rem] font-medium sm:text-base')}
              >
                {GROW_WEEK.together.room}
              </span>
            </div>

            {blocks.map((block, i) => (
              <div
                key={block.label}
                className="wk-block absolute flex w-[47%] items-center rounded-[0.9rem] px-3 sm:px-4"
                style={{
                  left: block.column === 'you' ? '0%' : '53%',
                  bottom: `calc(${pct(block.bottom)} + 2px)`,
                  height: `calc(${pct(block.hours)} - 4px)`,
                  transitionDelay: `${(block.withMeridio === 'meridio' ? i - 3 : 0) * 90}ms`,
                  ...lit(block.withMeridio === 'you' ? CREATIVE : FOLLOW_UP),
                }}
              >
                <span
                  className={cn(
                    'text-[0.9375rem] leading-tight font-medium sm:text-base',
                    block.withMeridio === 'you' ? 'text-white' : ink
                  )}
                >
                  {block.label}
                </span>
              </div>
            ))}

            {/* The week that doesn't fit: everything over the line, when it's just you. */}
            <div
              className="wk-over absolute left-0 w-[47%] rounded-t-[0.9rem]"
              data-on={alone}
              style={{ bottom: pct(capacity), height: pct(allTotal - capacity) }}
            />
            <div
              className="wk-over-label absolute left-[53%] flex items-center gap-2"
              data-on={alone}
              style={{ bottom: pct(capacity + (allTotal - capacity) / 2), translate: '0 50%' }}
            >
              <span className="text-xl leading-none text-[#c9431e]">←</span>
              <span className="text-[0.9375rem] font-semibold text-[#b23a17] sm:text-base">
                {GROW_WEEK.alone.over}
              </span>
            </div>

            {/* The hours in the week. */}
            <div
              className="absolute inset-x-0 border-t-2 border-dashed border-[var(--text-on-light)]"
              style={{ bottom: pct(capacity) }}
            >
              <span
                className={cn(
                  ink,
                  'absolute top-1.5 right-0 text-[0.9375rem] font-medium sm:text-base'
                )}
              >
                {GROW_WEEK.capacityLabel}
              </span>
            </div>
          </div>
          <div aria-hidden="true" className="mt-4 grid grid-cols-[47%_47%] justify-between">
            <span className={cn(ink, 'text-center text-base font-medium sm:text-lg')}>
              {GROW_WEEK.you}
            </span>
            <span
              className={cn(
                'text-center text-base font-medium transition-colors duration-500 sm:text-lg',
                alone ? 'text-[var(--grey-400)]' : ink
              )}
            >
              {GROW_WEEK.meridio}
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-5 lg:justify-end">
          <p aria-live="polite" className={cn(t.title, ink, 'text-balance')}>
            {alone ? GROW_WEEK.alone.caption : GROW_WEEK.together.caption}
          </p>
          <ul className="mt-8 grid gap-3 border-t border-[var(--grey-200)] pt-6">
            {(['you', 'meridio'] as const).map((owner) => (
              <li key={owner} className={cn(t.body, 'flex gap-3')}>
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-3.5 shrink-0 rounded-[0.3rem]"
                  style={lit(owner === 'you' ? CREATIVE : FOLLOW_UP)}
                />
                <span>
                  <span className={cn(ink, 'font-medium')}>
                    {owner === 'you' ? GROW_WEEK.you : GROW_WEEK.meridio}:
                  </span>{' '}
                  <span className={grey}>
                    {GROW_WEEK.tasks
                      .filter((task) => task.withMeridio === owner)
                      .map((task) => task.label.toLowerCase())
                      .join(', ')}
                    .
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
