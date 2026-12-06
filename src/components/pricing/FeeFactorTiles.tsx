'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { FluidAura, measurePalettes, type Palette } from '@/components/sections/FluidMeasureTile';

export interface FeeFactor {
  title: string;
  description: string;
}

/** Same tile grid and fluid hover as the homepage stats (DesignInPracticeSection). */
const tilePalettes: readonly Palette[] = [
  measurePalettes.intelligence,
  measurePalettes.partners,
  measurePalettes.fob,
];

function FeeFactorTile({
  factor,
  index,
  palette,
  active,
  onActiveChange,
}: {
  factor: FeeFactor;
  index: number;
  palette: Palette;
  active: boolean;
  onActiveChange: (active: boolean) => void;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const pointer = useRef({ x: 0.72, y: 0.68, inside: false });

  return (
    <motion.li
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
      initial={reducedMotion ? false : { y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: reducedMotion ? 0 : index * 0.08,
        duration: reducedMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex flex-col gap-12 overflow-hidden border-b border-[var(--border-light)] p-6 last:border-b-0 sm:gap-20 sm:p-8 md:border-r md:border-b-0 md:last:border-r-0 xl:gap-28"
    >
      <FluidAura
        palette={palette}
        active={active}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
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
          {factor.title}
        </h3>
        <p
          className={cn(
            'mt-2 max-w-[32ch] text-sm leading-[1.5] transition-colors duration-500 sm:text-base',
            active
              ? 'text-white/95 [text-shadow:0_1px_10px_rgba(0,0,0,0.14)]'
              : 'text-[var(--text-body)]'
          )}
        >
          {factor.description}
        </p>
      </div>
    </motion.li>
  );
}

export function FeeFactorTiles({ factors }: { factors: readonly FeeFactor[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <ol className="grid overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] md:grid-cols-3">
      {factors.map((factor, index) => (
        <FeeFactorTile
          key={factor.title}
          factor={factor}
          index={index}
          palette={tilePalettes[index % tilePalettes.length] ?? measurePalettes.intelligence}
          active={activeIndex === index}
          onActiveChange={(active) =>
            setActiveIndex((current) => (active ? index : current === index ? null : current))
          }
        />
      ))}
    </ol>
  );
}
