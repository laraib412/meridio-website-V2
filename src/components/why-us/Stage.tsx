'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { cn } from '@/lib/cn';

export type StageState = 'idle' | 'armed' | 'play';

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
}

/**
 * Holds a piece's movement until it is on screen, so it happens while someone is looking.
 * `idle` is the finished state: it is what renders on the server, without JavaScript, with
 * reduced motion, and when the piece is already in view on load. `armed` waits off screen;
 * `play` runs once it is seen.
 */
export function useStage<T extends HTMLElement>(
  threshold = 0.45
): [RefObject<T | null>, StageState] {
  const ref = useRef<T>(null);
  const [state, setState] = useState<StageState>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.8 && box.bottom > 0) return; // Already in view.
    setState('armed');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState('play');
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, state];
}

/** A wrapper that exposes the stage as `data-stage`, for pieces animated purely in CSS. */
export function Stage({ className, children }: { className?: string; children: ReactNode }) {
  const [ref, state] = useStage<HTMLDivElement>();
  return (
    <div ref={ref} data-stage={state} className={cn(className)}>
      {children}
    </div>
  );
}
