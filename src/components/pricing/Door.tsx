'use client';

import { useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { FluidAura, measurePalettes, type Palette } from '@/components/sections/FluidMeasureTile';
import { t } from '@/components/why-us/type';
import type { EnquiryStageValue } from '@/content/enquiry';
import type { StageCopy } from '@/content/pricing';
import { cn } from '@/lib/cn';

/**
 * The same moving smoke as the homepage's measure tiles, in each stage's own colour: green,
 * indigo and vermilion, matching its swatch.
 */
const DOOR_PALETTES: Record<EnquiryStageValue, Palette> = {
  launch: measurePalettes.partners,
  grow: {
    base: [0.18, 0.26, 0.53],
    mid: [0.36, 0.46, 0.78],
    cloud: [0.93, 0.94, 1],
    accent: [0.74, 0.7, 0.98],
    seed: 4.21,
    fallback: 'radial-gradient(120% 110% at 85% 18%, #eef0ff, #5b74c4 46%, #2f4386)',
  },
  scale: {
    base: [0.79, 0.26, 0.12],
    mid: [0.95, 0.48, 0.31],
    cloud: [1, 0.95, 0.9],
    accent: [1, 0.84, 0.56],
    seed: 11.9,
    fallback: 'radial-gradient(120% 110% at 85% 18%, #fff4ea, #f17a4f 46%, #c9431e)',
  },
};

/**
 * One of the three doors at the top of Pricing. On hover or focus it fills with its stage's
 * colour, moving under the pointer, and the words turn white.
 */
export function Door({ stage }: { stage: StageCopy }) {
  const reducedMotion = useReducedMotion() ?? false;
  const pointer = useRef({ x: 0.72, y: 0.68, inside: false });
  const [active, setActive] = useState(false);

  return (
    <a
      href={`#${stage.id}`}
      data-active={active}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') setActive(true);
      }}
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (event.clientX - rect.left) / rect.width,
          y: 1 - (event.clientY - rect.top) / rect.height,
          inside: true,
        };
      }}
      onPointerLeave={() => {
        pointer.current.inside = false;
        setActive(false);
      }}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className="door group relative isolate flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-[var(--grey-50)] p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)] sm:p-8 lg:min-h-[20rem]"
    >
      <FluidAura
        palette={DOOR_PALETTES[stage.id]}
        active={active}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
      <span aria-hidden="true" className="door-scrim" />
      {/* The name sits on the top line, so the three line up whatever the question's length. */}
      <span className="relative flex items-start justify-between gap-4">
        <span className={cn(t.title, 'door-words block')}>{stage.name}</span>
        <ArrowDown
          aria-hidden="true"
          className="door-arrow door-arrow-down mt-1 size-6 shrink-0 text-[var(--grey-500)]"
        />
      </span>
      <span className="door-words relative mt-auto block pt-10 lg:pt-16">
        <span className={cn(t.lead, 'block text-balance')}>{stage.question}</span>
        <span className={cn(t.body, 'door-detail mt-3 block max-w-[30ch]')}>{stage.door}</span>
      </span>
    </a>
  );
}
