import { ARCH_D, ARCH_H, ARCH_W, Arch, ArchDefs, Light, LightDefs, SceneSvg } from './objects';

/**
 * The four scenes on the Why us page. Each one makes a point with the logo's two objects rather
 * than decorating: the light lands in the arch, a decision lands on the data, fewer things get
 * made, and the arch waits for your collection.
 */

/** Opening: the logo as an object. The light drops into the arch once, when the page opens. */
export function HeroScene({ className }: { className?: string }) {
  const s = 5.2;
  const x = 92;
  const y = 96;
  const r = 12 * s;
  const cx = x + (ARCH_W / 2) * s;
  const floor = y + ARCH_H * s;
  return (
    <SceneSvg viewBox="0 0 660 560" className={className}>
      <ArchDefs id="hero-arch" />
      <LightDefs id="hero-light" r={r} />
      <Arch id="hero-arch" x={x} y={y} scale={s} />
      <Light
        id="hero-light"
        cx={cx}
        cy={floor + r * 0.22 - r}
        r={r}
        className="why-drop"
        shadowClassName="why-drop-shadow"
      />
    </SceneSvg>
  );
}

/** A small, fixed pseudo-random sequence so the scatter is the same on server and client. */
function seeded(seed: number) {
  let v = seed;
  return () => {
    v = (v * 16807) % 2147483647;
    return (v - 1) / 2147483646;
  };
}

const TASTE_BASE = 470;
const TASTE_BAR_W = 12;
const TASTE_GAP = 20;
const TASTE_BARS_N = 53;
const TASTE_FIRST_X = 80;
/** The bar the decision rests on. */
const TASTE_PEAK = 34;
function curve(x: number) {
  const peakX = TASTE_FIRST_X + TASTE_PEAK * TASTE_GAP;
  return (
    300 * Math.exp(-(((x - peakX) / 190) ** 2)) + 70 * Math.exp(-(((x - 330) / 140) ** 2)) + 34
  );
}
const TASTE_BARS = (() => {
  const rand = seeded(11);
  return Array.from({ length: TASTE_BARS_N }, (_, i) => {
    const x = TASTE_FIRST_X + i * TASTE_GAP;
    const jitter = i === TASTE_PEAK ? 1 : 0.8 + rand() * 0.16;
    return { x, h: Math.round(curve(x) * jitter) };
  });
})();

/** Taste and data: a row of signals, and one decision resting on the strongest. */
export function TasteScene({ className }: { className?: string }) {
  const r = 40;
  const peak = TASTE_BARS[TASTE_PEAK]!;
  const cx = peak.x + TASTE_BAR_W / 2;
  const cy = TASTE_BASE - peak.h - r + 1;
  return (
    <SceneSvg viewBox="0 0 1200 560" className={className}>
      <LightDefs id="taste-light" r={r} />
      <defs>
        {/* Each bar is a little column, lit from the left like everything else on the page. */}
        <linearGradient id="taste-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e7e3dd" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cbc5bb" />
        </linearGradient>
        <linearGradient id="taste-bar-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#d8d3cb" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <line x1={56} x2={1144} y1={TASTE_BASE} y2={TASTE_BASE} stroke="#d6d2cb" strokeWidth={1.25} />
      <g>
        {TASTE_BARS.map((bar) => (
          <g key={bar.x}>
            <rect
              x={bar.x}
              y={TASTE_BASE - bar.h}
              width={TASTE_BAR_W}
              height={bar.h}
              rx={TASTE_BAR_W / 2}
              fill="url(#taste-bar)"
            />
            <rect
              x={bar.x}
              y={TASTE_BASE - bar.h}
              width={TASTE_BAR_W}
              height={bar.h}
              rx={TASTE_BAR_W / 2}
              fill="url(#taste-bar-fade)"
            />
          </g>
        ))}
      </g>
      <ellipse
        cx={cx}
        cy={cy + r * 0.98}
        rx={r * 0.75}
        ry={r * 0.14}
        fill="rgb(24 29 38 / 0.28)"
        filter="url(#taste-light-blur)"
        className="why-drop-shadow"
      />
      <Light id="taste-light" cx={cx} cy={cy} r={r} grounded={false} className="why-drop" />
    </SceneSvg>
  );
}

const SUSTAIN_MADE = new Set([2, 3, 7]);

/** Make less: nine things you could make, three that get made. */
export function SustainabilityScene({ className }: { className?: string }) {
  const s = 2.05;
  const cols = 3;
  const cellW = 196;
  const cellH = 188;
  return (
    <SceneSvg viewBox="0 0 620 590" className={className}>
      <ArchDefs id="sustain-arch" />
      {Array.from({ length: 9 }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = 6 + col * cellW + (cellW - ARCH_W * s) / 2 - 8;
        const y = 30 + row * cellH;
        return SUSTAIN_MADE.has(i) ? (
          <Arch key={i} id="sustain-arch" x={x} y={y} scale={s} className="why-rise" />
        ) : (
          <path
            key={i}
            d={ARCH_D}
            transform={`translate(${x} ${y}) scale(${s})`}
            fill="none"
            stroke="#c9c4bc"
            strokeWidth={1.1 / s}
            strokeDasharray={`${3 / s} ${5 / s}`}
            className="why-ghost"
          />
        );
      })}
    </SceneSvg>
  );
}

/** Close: the arch is empty. Point at the button and the light rolls in. */
export function CloseScene({ className }: { className?: string }) {
  const s = 2.9;
  const x = 132;
  const y = 40;
  const r = 12 * s;
  const floor = y + ARCH_H * s;
  return (
    <SceneSvg viewBox="0 0 560 300" className={className}>
      <ArchDefs id="close-arch" />
      <LightDefs id="close-light" r={r} />
      <Arch id="close-arch" x={x} y={y} scale={s} />
      <g className="why-roll-in">
        <Light id="close-light" cx={468} cy={floor + r * 0.22 - r} r={r} />
      </g>
    </SceneSvg>
  );
}

/** How far the closing light rolls to land in the middle of the arch. */
export const CLOSE_ROLL_DISTANCE = 468 - (132 + (ARCH_W / 2) * 2.9);
