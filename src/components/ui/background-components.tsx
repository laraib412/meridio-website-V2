import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/*
 * A soft light sky blue radial glow, from a 21st.dev background snippet. The snippet's unused
 * counter state is left out; there is nothing to animate or track.
 */

const SKY_GLOW: CSSProperties = {
  backgroundImage: 'radial-gradient(circle at center, #93c5fd, transparent)',
};

/** The glow on its own. It fills its nearest positioned parent and never takes clicks. */
export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-slot="glow"
      className={cn('pointer-events-none absolute inset-0', className)}
      style={SKY_GLOW}
    />
  );
}

/** The block as published: a white, screen-tall panel with the glow behind its content. */
export function GlowBackground({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('relative min-h-screen w-full overflow-hidden bg-white', className)}>
      <Glow className="z-0" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * The glow as the background of a whole page. It stays centred in the screen while the page
 * scrolls, behind every section that leaves its own background clear. Sections that paint their
 * own colour cover it. The layer is held in place by sticky positioning, so it never shows outside
 * this wrapper (over the header or footer).
 */
export function PageGlowBackground({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div data-slot="page-glow" className={cn('relative isolate bg-white', className)}>
      <div aria-hidden="true" className="pointer-events-none sticky top-0 -z-10 -mb-[100lvh] h-lvh">
        <Glow />
      </div>
      {children}
    </div>
  );
}
