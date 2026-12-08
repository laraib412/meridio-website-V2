'use client';

import { useState, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';
import { useStage } from '@/components/why-us/Stage';
import { ink, t } from '@/components/why-us/type';
import { LAUNCH_JARGON } from '@/content/pricing';
import { cn } from '@/lib/cn';
import { Switch } from './parts';

type Face = 'factory' | 'plain';

/**
 * Launch: six words every factory uses and nobody explains. They start dark, in factory, and
 * turn over into plain English one by one when you get there. Tap a card to turn it back.
 */
export function Jargon() {
  const [ref, stage] = useStage<HTMLDivElement>(0.35);
  const words = LAUNCH_JARGON.words;
  const [faces, setFaces] = useState<Face[]>(() => words.map(() => 'plain'));
  // Cards turn one after another when the switch turns them all, and at once when tapped.
  const [wave, setWave] = useState(true);

  const all: Face | null = faces.every((f) => f === 'plain')
    ? 'plain'
    : faces.every((f) => f === 'factory')
      ? 'factory'
      : null;

  return (
    <div
      ref={ref}
      data-stage={stage}
      className="rounded-[2rem] bg-[var(--grey-50)] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <h3 className={cn(t.title, ink)}>{LAUNCH_JARGON.title}</h3>
        <Switch
          label={LAUNCH_JARGON.switchLabel}
          options={[
            { value: 'factory', label: LAUNCH_JARGON.modes.factory },
            { value: 'plain', label: LAUNCH_JARGON.modes.plain },
          ]}
          value={all ?? 'plain'}
          onChange={(face) => {
            setWave(true);
            setFaces(words.map(() => face));
          }}
        />
      </div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-3">
        {words.map((item, i) => (
          <li key={item.word}>
            <button
              type="button"
              aria-pressed={faces[i] === 'plain'}
              data-face={faces[i]}
              onClick={() => {
                setWave(false);
                setFaces((prev) =>
                  prev.map((f, j) => (j === i ? (f === 'plain' ? 'factory' : 'plain') : f))
                );
              }}
              className="jc group block h-[10rem] w-full cursor-pointer rounded-[1.5rem] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)] sm:h-[13rem] lg:h-[13.5rem]"
              style={{ '--jc-delay': wave ? `${i * 110}ms` : '0ms' } as CSSProperties}
            >
              <span className="jc-inner">
                <span className="jc-face jc-front">
                  <span className="font-display text-[clamp(1.5rem,2.6vw,2.375rem)] leading-[1.05] font-medium tracking-[-0.03em] text-white">
                    {item.word}
                  </span>
                  <RotateCcw
                    aria-hidden="true"
                    className="absolute right-5 bottom-5 size-5 text-white/45 transition-transform duration-500 group-hover:-rotate-180"
                  />
                </span>
                <span className="jc-face jc-back">
                  <span className={cn(ink, 'block text-[1.0625rem] font-semibold sm:text-lg')}>
                    {item.word}
                  </span>
                  <span className="mt-auto block font-display text-[1.0625rem] leading-[1.35] tracking-[-0.01em] text-[var(--grey-600)] sm:text-[1.1875rem] lg:text-[1.375rem]">
                    {item.plain}
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
