'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { MediaSlot } from '@/content/why-us';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from './Stage';
import { grey, ink, t } from './type';

/** Plays only while on screen, and never on its own for people who prefer reduced motion. */
function TileVideo({ slot }: { slot: MediaSlot }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={slot.src}
      poster={slot.poster}
      aria-label={slot.alt}
      muted
      loop
      playsInline
      preload="metadata"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

/**
 * A big photo or video tile. Until the file is supplied it shows an empty studio wall with the
 * shot brief on it, so it's clear what goes there.
 */
export function MediaTile({
  slot,
  sizes,
  className,
}: {
  slot: MediaSlot;
  sizes: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'relative isolate overflow-hidden rounded-[1.75rem] bg-[var(--grey-100)]',
        className
      )}
    >
      {slot.src ? (
        slot.kind === 'video' ? (
          <TileVideo slot={slot} />
        ) : (
          <Image src={slot.src} alt={slot.alt} fill sizes={sizes} className="object-cover" />
        )
      ) : (
        <div data-media-placeholder={slot.kind} className="media-cyc absolute inset-0">
          {slot.kind === 'video' ? (
            <span
              aria-hidden="true"
              className="media-play absolute top-6 right-6 lg:top-8 lg:right-8"
            />
          ) : null}
          <div aria-hidden="true" className="absolute inset-x-6 bottom-6 lg:inset-x-8 lg:bottom-8">
            <p className={cn(t.title, ink)}>{slot.kind === 'video' ? 'Video' : 'Photo'}</p>
            <p className={cn(t.body, grey, 'mt-2 max-w-[34ch]')}>{slot.brief}</p>
          </div>
        </div>
      )}
    </figure>
  );
}
