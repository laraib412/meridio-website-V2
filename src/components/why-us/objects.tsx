import type { ReactNode } from 'react';

/**
 * The logo, made into objects: the arch as a solid piece with real thickness, the light as a lit
 * sphere. They sit on the white page like products on a table, lit from the front left, so the
 * colour comes from the objects and never reads flat.
 *
 * Every piece takes an `id` so its gradients and filters stay unique when several scenes share
 * a page. All of it is decoration: scenes are hidden from screen readers.
 */

/** The logo's arch in logo units: outer radius 39.5, thickness 13, legs 37 below the centre. */
export const ARCH_W = 79;
export const ARCH_H = 76.5;
export const ARCH_D = 'M0 76.5V39.5a39.5 39.5 0 0 1 79 0v37H66V39.5a26.5 26.5 0 0 0-53 0v37Z';

const INK = '24 29 38';

export function SceneSvg({
  viewBox,
  className,
  children,
}: {
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

/** Gradients and soft shadows for porcelain arches. Blur sizes are in logo units. */
export function ArchDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.55" stopColor="#f7f5f1" />
        <stop offset="1" stopColor="#ebe7e1" />
      </linearGradient>
      <linearGradient id={`${id}-side`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f1eee9" />
        <stop offset="0.45" stopColor="#ddd8cf" />
        <stop offset="1" stopColor="#c9c3b8" />
      </linearGradient>
      <linearGradient id={`${id}-cast`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor={`rgb(${INK})`} stopOpacity="0.15" />
        <stop offset="1" stopColor={`rgb(${INK})`} stopOpacity="0" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <filter id={`${id}-tight`} x="-30%" y="-300%" width="160%" height="700%">
        <feGaussianBlur stdDeviation="0.7" />
      </filter>
    </defs>
  );
}

export interface ArchProps {
  id: string;
  /** Top left of the front face, in scene units. */
  x: number;
  y: number;
  /** Scene units per logo unit. */
  scale: number;
  /** How far the back face sits from the front, in logo units: right and up. */
  depth?: readonly [number, number];
  shadow?: boolean;
  className?: string;
}

/** A porcelain arch with thickness, a cast shadow on the floor and contact shadows at its feet. */
export function Arch({ id, x, y, scale, depth = [8, -5.5], shadow = true, className }: ArchProps) {
  const [dx, dy] = depth;
  const steps = 22;
  // Back to front, so each layer covers the one behind it and the stack reads as a solid side.
  const layers = Array.from({ length: steps }, (_, i) => steps - i);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={className}>
      {shadow && (
        <g>
          {/* The arch laid flat on the floor, falling back and to the right, away from the light. */}
          <path
            d={ARCH_D}
            transform={`matrix(1 0 -0.42 0.1 ${0.42 * ARCH_H} ${0.9 * ARCH_H})`}
            fill={`url(#${id}-cast)`}
            filter={`url(#${id}-soft)`}
          />
          <rect
            x={0}
            y={ARCH_H - 0.7}
            width={13 + dx * 0.6}
            height={1.4}
            rx={0.7}
            fill={`rgb(${INK} / 0.22)`}
            filter={`url(#${id}-tight)`}
          />
          <rect
            x={66}
            y={ARCH_H - 0.7}
            width={13 + dx * 0.6}
            height={1.4}
            rx={0.7}
            fill={`rgb(${INK} / 0.22)`}
            filter={`url(#${id}-tight)`}
          />
        </g>
      )}
      <g fill={`url(#${id}-side)`}>
        {layers.map((i) => (
          <path
            key={i}
            d={ARCH_D}
            transform={`translate(${(dx * i) / steps} ${(dy * i) / steps})`}
          />
        ))}
      </g>
      <path d={ARCH_D} fill={`url(#${id}-face)`} />
      {/* A hairline catch-light on the front edges. */}
      <path d={ARCH_D} fill="none" stroke="#ffffff" strokeWidth={0.4} strokeOpacity={0.9} />
    </g>
  );
}

/** Gradients for the light: a vermilion sphere lit from the front left, with a warm bounce. */
export function LightDefs({ id, r }: { id: string; r: number }) {
  return (
    <defs>
      <radialGradient id={`${id}-ball`} cx="0.42" cy="0.38" r="0.66" fx="0.32" fy="0.26">
        <stop offset="0" stopColor="#ffa27c" />
        <stop offset="0.28" stopColor="#f3703f" />
        <stop offset="0.62" stopColor="#e1532a" />
        <stop offset="0.86" stopColor="#c4411f" />
        <stop offset="1" stopColor="#a6361b" />
      </radialGradient>
      <radialGradient id={`${id}-bounce`} cx="0.66" cy="0.9" r="0.5">
        <stop offset="0" stopColor="#ff8a5e" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ff8a5e" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#e4572e" stopOpacity="0.22" />
        <stop offset="1" stopColor="#e4572e" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-blur`} x="-50%" y="-200%" width="200%" height="500%">
        <feGaussianBlur stdDeviation={r * 0.14} />
      </filter>
      <filter id={`${id}-shine`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={r * 0.07} />
      </filter>
    </defs>
  );
}

export interface LightProps {
  id: string;
  cx: number;
  cy: number;
  r: number;
  /** Shadow and warm glow on the surface the sphere rests on. */
  grounded?: boolean;
  /** Classes for the sphere and for its shadow, so they can move together. */
  className?: string;
  shadowClassName?: string;
}

export function Light({ id, cx, cy, r, grounded = true, className, shadowClassName }: LightProps) {
  return (
    <>
      {grounded && (
        <g className={shadowClassName}>
          <ellipse
            cx={cx}
            cy={cy + r * 0.98}
            rx={r * 1.7}
            ry={r * 0.32}
            fill={`url(#${id}-glow)`}
          />
          <ellipse
            cx={cx + r * 0.18}
            cy={cy + r * 0.96}
            rx={r * 0.92}
            ry={r * 0.16}
            fill={`rgb(${INK} / 0.32)`}
            filter={`url(#${id}-blur)`}
          />
        </g>
      )}
      <g className={className}>
        <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-ball)`} />
        <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-bounce)`} />
        <ellipse
          cx={cx - r * 0.36}
          cy={cy - r * 0.42}
          rx={r * 0.24}
          ry={r * 0.16}
          transform={`rotate(-30 ${cx - r * 0.36} ${cy - r * 0.42})`}
          fill="#ffffff"
          fillOpacity={0.55}
          filter={`url(#${id}-shine)`}
        />
      </g>
    </>
  );
}
