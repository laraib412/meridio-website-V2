'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { prefersReducedMotion, useStage } from '@/components/why-us/Stage';
import { grey, ink, t } from '@/components/why-us/type';
import { lit } from '@/components/why-us/room/parts';
import { SCALE_WEEK } from '@/content/pricing';
import { cn } from '@/lib/cn';

const { updates, collections } = SCALE_WEEK;

/** The order your lead works through the week: a bit of each collection at a time. */
const ORDER = (() => {
  const lanes = collections.map((_, c) =>
    updates.flatMap((u, i) => (u.collection === c ? [i] : []))
  );
  const order: number[] = [];
  for (let row = 0; order.length < updates.length; row++) {
    for (const lane of lanes) if (lane[row] !== undefined) order.push(lane[row]!);
  }
  return order;
})();
const POSITION = new Map(ORDER.map((index, position) => [index, position]));
const STEP_MS = 150;

/**
 * Scale: a week of updates from three collections, sorted by your lead. Most are handled and
 * filed; the three that need a decision come to you.
 */
export function SortedWeek() {
  const [ref, stage] = useStage<HTMLDivElement>(0.35);
  const [step, setStep] = useState(updates.length);
  const timer = useRef<number | null>(null);

  const run = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    setStep(0);
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s + 1 >= updates.length && timer.current) {
          window.clearInterval(timer.current);
          timer.current = null;
        }
        return Math.min(s + 1, updates.length);
      });
    }, STEP_MS);
  }, []);

  useEffect(() => {
    if (stage === 'armed') setStep(0);
    if (stage === 'play') {
      const id = window.setTimeout(run, 500);
      return () => window.clearTimeout(id);
    }
  }, [stage, run]);
  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    []
  );

  const done = (index: number) => (POSITION.get(index) ?? 0) < step;
  const handled = updates.filter((u, i) => !u.needsYou && done(i)).length;
  const needsYou = updates.map((u, i) => ({ ...u, i })).filter((u) => u.needsYou);

  return (
    <div ref={ref} className="rounded-[2rem] bg-[var(--grey-50)] p-5 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <h3 className={cn(t.title, ink)}>{SCALE_WEEK.title}</h3>
        <button
          type="button"
          onClick={() => (prefersReducedMotion() ? setStep(updates.length) : run())}
          className={cn(
            ink,
            'inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-[var(--grey-300)] bg-white px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:border-[var(--text-on-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-on-light)] sm:self-auto sm:text-base'
          )}
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {SCALE_WEEK.replay}
        </button>
      </div>

      <div className="mt-8 grid gap-y-8 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="space-y-7 lg:col-span-7">
          {collections.map((collection, c) => (
            <div key={collection.name}>
              <p className={cn(ink, 'flex items-center gap-2.5 text-lg font-medium')}>
                <span
                  aria-hidden="true"
                  className="size-3 rounded-full"
                  style={lit(collection.colour)}
                />
                {collection.name}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {updates.map((u, i) => {
                  if (u.collection !== c) return null;
                  const state = done(i) ? (u.needsYou ? 'needs' : 'handled') : 'new';
                  return (
                    <li
                      key={u.text}
                      data-state={state}
                      className="sw-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.9375rem] leading-snug sm:text-base"
                    >
                      {state === 'handled' ? (
                        <Check aria-hidden="true" className="size-4 shrink-0" />
                      ) : state === 'needs' ? (
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full"
                          style={lit(collection.colour)}
                        />
                      )}
                      {u.text}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[1.5rem] bg-white p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-4">
              <p className={cn(t.body, ink, 'font-medium')}>{SCALE_WEEK.handled}</p>
              <p
                className={cn(
                  ink,
                  'font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-none font-medium tracking-[-0.04em] tabular-nums'
                )}
              >
                {handled}
              </p>
            </div>
            <div className="mt-6 border-t border-[var(--grey-200)] pt-6">
              <p className={cn(t.body, ink, 'flex items-center gap-2.5 font-medium')}>
                {SCALE_WEEK.needsYou}
                <span
                  className="inline-flex size-7 items-center justify-center rounded-full text-[0.9375rem] font-semibold text-white tabular-nums"
                  style={lit(['#e4572e', '#b23a17'])}
                >
                  {needsYou.filter((u) => done(u.i)).length}
                </span>
              </p>
              <ul className="mt-4 space-y-3">
                {needsYou.map((u) => {
                  const collection = collections[u.collection]!;
                  return (
                    <li key={u.text} className="relative min-h-[4.75rem]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[1rem] border-2 border-dashed border-[var(--grey-200)]"
                      />
                      {done(u.i) ? (
                        <span className="room-in relative flex h-full min-h-[4.75rem] flex-col justify-center rounded-[1rem] bg-[var(--grey-50)] px-4 py-3 shadow-[0_10px_24px_-16px_rgb(24_29_38/0.45)]">
                          <span
                            className={cn(
                              grey,
                              'flex items-center gap-2 text-[0.9375rem] sm:text-base'
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className="size-2 rounded-full"
                              style={lit(collection.colour)}
                            />
                            {collection.name}
                          </span>
                          <span className={cn(ink, 'mt-0.5 text-lg font-medium')}>{u.text}</span>
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <p className={cn(t.body, grey, 'mt-6 text-balance')}>{SCALE_WEEK.caption}</p>
        </div>
      </div>
    </div>
  );
}
