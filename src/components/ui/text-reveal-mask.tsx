'use client';

/**
 * Adapted from "Text Reveal (Mask)" by soralabs on 21st.dev
 * https://21st.dev/@soralabs/components/text-reveal-mask
 *
 * Lines slide up from behind a mask as they scroll into view. Changes from the original:
 * - The text is rendered plain on the server and stays plain if JavaScript never runs, so nothing
 *   depends on the animation to be readable.
 * - It only masks text that is still below the fold when the page loads; text already on screen is
 *   left alone rather than hidden and replayed.
 * - Once the lines have arrived it goes back to plain text, so it reflows normally on resize.
 * - Reduced motion is read after hydration, so the server and first client render always match.
 */

import { motion, useInView, useReducedMotion } from 'motion/react';
import { type ElementType, Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

// useLayoutEffect warns during server rendering; this runs only in the browser.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Phase = 'plain' | 'armed' | 'playing';

export interface TextRevealMaskProps {
  text: string;
  /** Element to render, usually a heading. */
  as?: ElementType;
  id?: string;
  className?: string;
  /** Seconds before the first line moves. */
  delay?: number;
  /** Seconds between lines. */
  stagger?: number;
  /** Seconds each line takes. */
  duration?: number;
}

function groupWordsIntoLines(root: HTMLElement): string[][] {
  const lines: string[][] = [];
  let lastTop = Number.NaN;
  root.querySelectorAll<HTMLElement>('[data-word]').forEach((word) => {
    if (word.offsetTop !== lastTop) {
      lines.push([]);
      lastTop = word.offsetTop;
    }
    lines.at(-1)?.push(word.textContent ?? '');
  });
  return lines;
}

export function TextRevealMask({
  text,
  as: Tag = 'p',
  id,
  className,
  delay = 0,
  stagger = 0.09,
  duration = 0.9,
}: TextRevealMaskProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const [phase, setPhase] = useState<Phase>('plain');
  const [lines, setLines] = useState<string[][]>([]);
  const words = text.split(/\s+/).filter(Boolean);

  // Decide once, after hydration, whether this text is still waiting below the fold.
  useBrowserLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const below = el.getBoundingClientRect().top > window.innerHeight * 0.92;
    if (!below) return;
    setLines(groupWordsIntoLines(el));
    setPhase('armed');
    // Only on mount: later scrolling is handled by useInView.
  }, []);

  // Re-measure if the width changes before the lines have played.
  useEffect(() => {
    if (phase !== 'armed') return;
    const el = ref.current;
    if (!el) return;
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      setPhase('plain');
      requestAnimationFrame(() => {
        setLines(groupWordsIntoLines(el));
        setPhase('armed');
      });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [phase]);

  useEffect(() => {
    if (inView && phase === 'armed') setPhase('playing');
  }, [inView, phase]);

  const masked = phase !== 'plain' && lines.length > 0;

  return (
    <Tag ref={ref} id={id} className={className} aria-label={masked ? text : undefined}>
      {masked
        ? lines.map((line, index) => (
            <span
              key={`${index}-${line[0]}`}
              aria-hidden="true"
              className="-mb-[0.16em] -mt-[0.04em] block overflow-hidden pb-[0.16em] pt-[0.04em]"
            >
              <motion.span
                className="block will-change-transform"
                initial={{ y: '112%' }}
                animate={{ y: phase === 'playing' ? '0%' : '112%' }}
                transition={{ duration, delay: delay + index * stagger, ease: EXPO_OUT }}
                onAnimationComplete={() => {
                  if (phase === 'playing' && index === lines.length - 1) setPhase('plain');
                }}
              >
                {line.join(' ')}
              </motion.span>
            </span>
          ))
        : words.map((word, index) => (
            <Fragment key={`${index}-${word}`}>
              <span data-word>{word}</span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
    </Tag>
  );
}

/** Lines known ahead of time (a hero headline) rise on first paint with CSS, before any JavaScript runs. */
export function MaskedLines({
  lines,
  className,
  lineClassName,
}: {
  lines: readonly string[];
  className?: string;
  lineClassName?: (index: number) => string | undefined;
}) {
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span
          key={line}
          className="-mb-[0.16em] -mt-[0.04em] block overflow-hidden pb-[0.16em] pt-[0.04em]"
        >
          <span
            className={cn('meridio-mask-rise block', lineClassName?.(index))}
            style={{ animationDelay: `${0.08 + index * 0.11}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
