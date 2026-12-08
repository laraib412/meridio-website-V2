'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { Button } from '@/components/ui/Button';
import { RULE_PRICE } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { useStage } from './Stage';
import { grey, ink, t } from './type';

/** whole: one dark bar. apart: four lit parts. moved: freight is up, waiting for you. */
type Phase = 'whole' | 'apart' | 'moved' | 'approved';

const { parts, change, currency, unit } = RULE_PRICE;
const base = parts.reduce((sum, part) => sum + part.value, 0);
const money = (value: number) => `${currency}${value.toFixed(2)}`;

function litPart(colour: readonly [string, string]): CSSProperties {
  return {
    backgroundImage: `radial-gradient(120% 90% at 20% 0%, rgb(255 255 255 / 0.28), transparent 55%), linear-gradient(180deg, ${colour[0]}, ${colour[1]})`,
    boxShadow: `inset 0 1px 0 rgb(255 255 255 / 0.35), inset 0 -14px 28px rgb(0 0 0 / 0.14), 0 22px 36px -22px ${colour[1]}`,
  };
}

/**
 * One price, taken apart into what it's made of. Then a number moves, and nothing happens
 * until you approve it. The finished, waiting state is what renders first; the build-up only
 * plays when the piece scrolls into view.
 */
export function PriceSplit() {
  const [ref, stage] = useStage<HTMLDivElement>(0.5);
  const [phase, setPhase] = useState<Phase>('moved');

  useEffect(() => {
    if (stage === 'armed') setPhase('whole');
    if (stage !== 'play') return;
    const timers = [
      window.setTimeout(() => setPhase('apart'), 500),
      window.setTimeout(() => setPhase('moved'), 2100),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [stage]);

  const replay = () => {
    setPhase('whole');
    window.setTimeout(() => setPhase('apart'), 500);
    window.setTimeout(() => setPhase('moved'), 2100);
  };

  const split = phase !== 'whole';
  const moved = phase === 'moved' || phase === 'approved';
  const approved = phase === 'approved';
  const total = approved ? base + change.by : base;
  const columns = parts
    .map((part) => `${part.value + (moved && part.name === change.part ? change.by : 0)}fr`)
    .join(' ');

  return (
    <div ref={ref} data-phase={phase}>
      <p className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <span
          data-price-total
          className={cn(t.display1, ink, 'tabular-nums transition-colors duration-500')}
        >
          {money(total)}
        </span>
        <span className={cn(t.lead, grey)}>{unit}</span>
      </p>

      {/* The bar: dark and whole, then it comes apart into its four lit parts. */}
      <div aria-hidden="true" className="relative mt-8 lg:mt-12">
        <div
          className={cn(
            'flex h-[clamp(4.5rem,9vw,8rem)] transition-[gap] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
            split ? 'gap-2 sm:gap-3' : 'gap-0'
          )}
        >
          {parts.map((part) => {
            const pending = part.name === change.part;
            return (
              <div
                key={part.name}
                className="flex min-w-0 rounded-[1rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:rounded-[1.25rem]"
                style={{ flexGrow: part.value + (pending && moved ? change.by : 0) }}
              >
                <div
                  className="h-full min-w-0 flex-1 rounded-[inherit]"
                  style={litPart(part.colour)}
                />
                {pending ? (
                  <div
                    className={cn(
                      'price-pending h-full rounded-r-[inherit] transition-[flex-grow,opacity] duration-700',
                      moved ? 'opacity-100' : 'opacity-0',
                      approved && 'price-pending-approved'
                    )}
                    style={
                      {
                        flexGrow: moved ? change.by : 0,
                        '--pending-a': part.colour[0],
                        '--pending-b': part.colour[1],
                      } as CSSProperties
                    }
                  />
                ) : null}
              </div>
            );
          })}
        </div>
        <div
          className={cn(
            'price-whole pointer-events-none absolute inset-0 rounded-[1rem] transition-opacity duration-500 lg:rounded-[1.25rem]',
            split ? 'opacity-0' : 'opacity-100'
          )}
        />
      </div>

      {/* What each part costs. Lined up under the bar on wide screens, a list on phones. */}
      <ul
        className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:[grid-template-columns:var(--price-cols)] sm:gap-x-3 lg:mt-8"
        style={{ '--price-cols': columns } as CSSProperties}
      >
        {parts.map((part) => {
          const pending = part.name === change.part && moved;
          const value = part.value + (pending && approved ? change.by : 0);
          return (
            <li
              key={part.name}
              className={cn(
                'min-w-0 transition-opacity duration-500',
                split ? 'opacity-100' : 'sm:opacity-0'
              )}
            >
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full sm:hidden"
                  style={litPart(part.colour)}
                />
                <span className={cn(t.body, grey)}>{part.name}</span>
              </span>
              <span className={cn(t.title, ink, 'mt-1 block tabular-nums')}>{money(value)}</span>
              {pending && !approved ? (
                <span className={cn(t.body, grey, 'mt-1 block')}>+{money(change.by)} waiting</span>
              ) : null}
            </li>
          );
        })}
      </ul>

      {/* The only way a number moves: you say yes. */}
      <div
        aria-live="polite"
        className="mt-10 flex min-h-[3.25rem] flex-col gap-5 border-t border-[var(--grey-200)] pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-14"
      >
        {phase === 'moved' ? (
          <>
            <p className={cn(t.lead, ink, 'max-w-[34ch]')}>{change.reason}</p>
            <Button size="lg" onClick={() => setPhase('approved')} className="shrink-0">
              {change.approve}
            </Button>
          </>
        ) : approved ? (
          <>
            <p className={cn(t.lead, ink, 'max-w-[34ch]')}>{change.approved}</p>
            <Button variant="outline-light" size="lg" onClick={replay} className="shrink-0">
              {change.replay}
            </Button>
          </>
        ) : (
          <p className={cn(t.lead, grey)}>&nbsp;</p>
        )}
      </div>
    </div>
  );
}
