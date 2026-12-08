import type { CSSProperties } from 'react';
import { ROOM_PEOPLE, type RoomPersonId } from '@/content/client-room';
import { cn } from '@/lib/cn';

/** Type inside the demo window: a product's UI, kept large enough to read at a glance. */
export const ui = {
  base: 'text-[0.9375rem] leading-[1.45]',
  label: 'text-[0.875rem] leading-[1.4] text-[var(--grey-600)]',
  value: 'text-[1.0625rem] leading-[1.35] font-medium text-[var(--text-on-light)]',
  big: 'font-display font-medium tracking-[-0.03em] text-[var(--text-on-light)]',
} as const;

export function lit(colour: readonly [string, string]): CSSProperties {
  return {
    backgroundImage: `radial-gradient(120% 100% at 30% 0%, rgb(255 255 255 / 0.3), transparent 60%), linear-gradient(180deg, ${colour[0]}, ${colour[1]})`,
  };
}

export function person(id: RoomPersonId | 'auto') {
  if (id === 'auto') {
    return { id, label: 'Workspace', initial: 'A', colour: ['#d5d6da', '#9fa1a8'] as const };
  }
  return ROOM_PEOPLE.find((p) => p.id === id)!;
}

/** A role, not a person: a lit disc with the role's initial. */
export function Avatar({
  who,
  size = 'md',
  className,
}: {
  who: RoomPersonId | 'auto';
  size?: 'sm' | 'md';
  className?: string;
}) {
  const p = person(who);
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_2px_6px_-2px_rgb(24_29_38/0.35)]',
        size === 'sm' ? 'size-7 text-[0.75rem]' : 'size-9 text-[0.875rem]',
        className
      )}
      style={lit(p.colour)}
    >
      {p.initial}
    </span>
  );
}

export function StatusPill({ label }: { label: string }) {
  return (
    <span
      className={cn(
        ui.base,
        'inline-flex items-center gap-2 rounded-full bg-[#e9f6ee] px-3 py-1 font-medium text-[#17703f]'
      )}
    >
      <span className="room-pulse size-2 rounded-full bg-[#22a35a]" />
      {label}
    </span>
  );
}
