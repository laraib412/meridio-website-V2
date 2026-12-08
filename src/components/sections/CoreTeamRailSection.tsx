'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import TeamLanyardRail from '@/components/ui/team-lanyard-rail';
import { CORE_TEAM_RAIL_COPY, MERIDIO_CORE_TEAM } from '@/content/core-team';
import { cn } from '@/lib/cn';

/**
 * Interactive Core Team Lanyard Rail on the Meet the Team page.
 *
 * Showcases the 6 core Meridio leads (Anshita, Zain, Laraib, Chayanika, Vinod,
 * Sebukta) on Direction A Atelier Ecru with physics-driven swinging, pullable
 * retractable reels, horizontal sliding, and 180-degree card flipping.
 */
export function CoreTeamRailSection({
  headingLevel = 'h2',
  eyebrow = CORE_TEAM_RAIL_COPY.eyebrow,
  heading = CORE_TEAM_RAIL_COPY.heading,
  headingClassName,
  className,
}: {
  headingLevel?: 'h1' | 'h2';
  eyebrow?: ReactNode;
  heading?: string;
  headingClassName?: string;
  className?: string;
}) {
  return (
    <TeamLanyardRail
      id="core-team-rail"
      items={MERIDIO_CORE_TEAM}
      eyebrow={eyebrow}
      heading={heading}
      headingLevel={headingLevel}
      headingClassName={headingClassName}
      caption={CORE_TEAM_RAIL_COPY.caption}
      autoplay={false}
      className={cn('scroll-mt-20', className)}
      action={
        <Link
          href={CORE_TEAM_RAIL_COPY.ctaHref}
          className="inline-flex items-center gap-2 rounded-[var(--radius-panel)] bg-[var(--accent-primary)] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--info-border)]"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--signature-coral)]" />
          <span>{CORE_TEAM_RAIL_COPY.ctaLabel}</span>
        </Link>
      }
    />
  );
}
