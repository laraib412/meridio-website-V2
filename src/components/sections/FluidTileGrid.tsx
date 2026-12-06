'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { FluidAura, measurePalettes, type Palette } from '@/components/sections/FluidMeasureTile';

export interface FluidTileItem {
  title: string;
  description: string;
}

/**
 * Numbered tiles with the same fluid hover as the homepage stats (DesignInPracticeSection).
 * Used for the pricing fee factors and the About page's transparency and sustainability points.
 */
export type FluidPaletteName = keyof typeof measurePalettes;

/** Palettes are passed by name so server components can choose them. */
const defaultPalettes: readonly FluidPaletteName[] = [
  'intelligence',
  'partners',
  'fob',
  'leadTime',
];

const columnClasses = {
  3: 'md:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
} as const;

function FluidTile({
  item,
  index,
  palette,
  active,
  onActiveChange,
}: {
  item: FluidTileItem;
  index: number;
  palette: Palette;
  active: boolean;
  onActiveChange: (active: boolean) => void;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const pointer = useRef({ x: 0.72, y: 0.68, inside: false });

  return (
    <li
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') onActiveChange(true);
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
        onActiveChange(false);
      }}
      className="relative overflow-hidden bg-[var(--surface-elevated)] p-6 sm:p-8"
    >
      <FluidAura
        palette={palette}
        active={active}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
      {/* Only the content slides in, so the tile background never uncovers the divider colour. */}
      <motion.div
        initial={reducedMotion ? false : { y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: reducedMotion ? 0 : index * 0.08,
          duration: reducedMotion ? 0 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 flex h-full flex-col gap-12 sm:gap-20 xl:gap-28"
      >
        <span
          aria-hidden="true"
          className={cn(
            'relative z-10 block text-[clamp(3.25rem,5vw,5rem)] leading-none font-normal tracking-[-0.05em] tabular-nums transition-colors duration-500',
            active
              ? 'text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.13)]'
              : 'text-[var(--text-on-light)]'
          )}
        >
          0{index + 1}
        </span>
        <div className="relative z-10">
          <h3
            className={cn(
              'text-lg font-medium transition-colors duration-500',
              active
                ? 'text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.14)]'
                : 'text-[var(--text-on-light)]'
            )}
          >
            {item.title}
          </h3>
          <p
            className={cn(
              'mt-2 max-w-[32ch] text-sm leading-[1.5] transition-colors duration-500 sm:text-base',
              active
                ? 'text-white/95 [text-shadow:0_1px_10px_rgba(0,0,0,0.14)]'
                : 'text-[var(--text-body)]'
            )}
          >
            {item.description}
          </p>
        </div>
      </motion.div>
    </li>
  );
}

export function FluidTileGrid({
  items,
  columns = 3,
  palettes = defaultPalettes,
}: {
  items: readonly FluidTileItem[];
  columns?: keyof typeof columnClasses;
  palettes?: readonly FluidPaletteName[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    // 1px gaps over a border-coloured background draw the dividers for any column count.
    <ol
      className={cn(
        'grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--border-light)]',
        columnClasses[columns]
      )}
    >
      {items.map((item, index) => (
        <FluidTile
          key={item.title}
          item={item}
          index={index}
          palette={measurePalettes[palettes[index % palettes.length] ?? 'intelligence']}
          active={activeIndex === index}
          onActiveChange={(active) =>
            setActiveIndex((current) => (active ? index : current === index ? null : current))
          }
        />
      ))}
    </ol>
  );
}
