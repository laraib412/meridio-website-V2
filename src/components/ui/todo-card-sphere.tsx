'use client';

/**
 * Collection to-do sphere — the "Your to-do list has a to-do list." card field.
 *
 * Drag / flick / scroll (or arrow keys) to turn it; it coasts and settles one of eight big
 * job cards (trend report, tech pack, factory call…) at the front, surrounded by the small
 * tasks that pile up around them. Dates, versions, codes and costs on the cards are
 * illustrative props, not real client data.
 *
 * Interaction engine adapted from Cue Foundations · Interactive Card Sphere (cue200),
 * https://cuedesign.space/component/cue200 — the artwork, palette and copy are Meridio's.
 *
 *   <div style={{ height: 620 }}><CardSphere /></div>
 *
 * The animation writes styles straight to DOM nodes in one requestAnimationFrame loop — no re-renders.
 */
import { useEffect, useRef, type CSSProperties } from 'react';

export type CardSphereProps = {
  /** called when a big job card settles at the front (index into JOBS, 0–7) */
  onSettle?: (job: number) => void;
  className?: string;
  style?: CSSProperties;
};

/* ---------- Meridio palette (tokens.css + the homepage Launch/Grow/Scale colours) ---------- */
const INK = '#181d26',
  INK_SOFT = '#262d3a',
  BODY = '#41454d',
  PAPER = '#ffffff',
  WARM = '#fbfaf7',
  SAND = '#f5e9d4',
  PEACH_SAND = '#f7ead7',
  MINT = '#cff3ed',
  SKY = '#e8f0fc',
  YELLOW = '#f4d35e',
  PEACH = '#fcab79',
  CORAL = '#aa2d00';
const SANS = 'var(--font-inter),Inter,system-ui,sans-serif';
const MONO = 'var(--font-ibm-plex-mono),ui-monospace,monospace';
/** garment colours for swatch chips */
const GARMENT = [
  '#8a9a7b',
  '#c9784a',
  '#2d3a4f',
  '#e7dcc6',
  '#9b3d23',
  '#a8d8c4',
  '#fcab79',
  '#d9a441',
  '#5f8a73',
];

/* ---------- maths ---------- */
type Vec = { x: number; y: number; z: number };
type Quat = [number, number, number, number];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const bez = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
  let t = x;
  for (let i = 0; i < 6; i++) {
    const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x;
    const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t;
    if (Math.abs(d) < 1e-6) break;
    t = clamp(t - cx / d);
  }
  return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
};
const SETTLE = bez(0.25, 0.75, 0.2, 1); // fast start, long glide
const V = (x: number, y: number, z: number): Vec => ({ x, y, z });
const norm = (a: Vec) => {
  const n = Math.hypot(a.x, a.y, a.z) || 1;
  return V(a.x / n, a.y / n, a.z / n);
};
const dot = (a: Vec, b: Vec) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: Vec, b: Vec) =>
  V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
const qmul = (a: Quat, b: Quat): Quat => [
  a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
  a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
  a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
];
const qaxis = (axis: Vec, ang: number): Quat => {
  const s = Math.sin(ang / 2),
    a = norm(axis);
  return [Math.cos(ang / 2), a.x * s, a.y * s, a.z * s];
};
const qnorm = (q: Quat): Quat => {
  const n = Math.hypot(q[0], q[1], q[2], q[3]);
  return [q[0] / n, q[1] / n, q[2] / n, q[3] / n];
};
const qrot = (q: Quat, v: Vec): Vec => {
  const [w, x, y, z] = q,
    ix = w * v.x + y * v.z - z * v.y,
    iy = w * v.y + z * v.x - x * v.z,
    iz = w * v.z + x * v.y - y * v.x,
    iw = -x * v.x - y * v.y - z * v.z;
  return V(
    ix * w + iw * -x + iy * -z - iz * -y,
    iy * w + iw * -y + iz * -x - ix * -z,
    iz * w + iw * -z + ix * -y - iy * -x
  );
};
const qslerp = (a: Quat, b: Quat, t: number): Quat => {
  let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  if (c < 0) {
    b = [-b[0], -b[1], -b[2], -b[3]];
    c = -c;
  }
  if (c > 0.9995)
    return qnorm([
      lerp(a[0], b[0], t),
      lerp(a[1], b[1], t),
      lerp(a[2], b[2], t),
      lerp(a[3], b[3], t),
    ]);
  const th = Math.acos(c),
    s = Math.sin(th),
    ka = Math.sin((1 - t) * th) / s,
    kb = Math.sin(t * th) / s;
  return [
    a[0] * ka + b[0] * kb,
    a[1] * ka + b[1] * kb,
    a[2] * ka + b[2] * kb,
    a[3] * ka + b[3] * kb,
  ];
};
const qbetween = (from: Vec, to: Vec): Quat => {
  const c = clamp(dot(from, to), -1, 1);
  if (c > 0.99999) return [1, 0, 0, 0];
  return qaxis(c < -0.99999 ? V(0, 1, 0) : cross(from, to), Math.acos(c));
};
const fib = (n: number, i: number, off = 0) => {
  const y = 1 - (2 * (i + 0.5)) / n,
    r = Math.sqrt(1 - y * y),
    t = Math.PI * (3 - Math.sqrt(5)) * i + off;
  return V(Math.cos(t) * r, y, Math.sin(t) * r);
};

/* ---------- artwork ----------
 * Big job cards are authored at 400×500; small cards scale with their own width `w`.
 * Text on big cards stays ≥14px at base size so it is still legible when the sphere is small. */
const mono = (size: number, color = BODY, extra = '') =>
  `font:500 ${size}px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${color};${extra}`;
const sans = (weight: number, size: number, color = INK, extra = '') =>
  `font:${weight} ${size}px/1.05 ${SANS};letter-spacing:-.035em;color:${color};${extra}`;
const header = (left: string, right: string, color = BODY, strong = INK) =>
  `<div style="display:flex;justify-content:space-between;${mono(15, color)}">${left}<span style="color:${strong}">${right}</span></div>`;

/** zig-zag "pinking shears" outline as a clip-path polygon */
const pinked = (teeth = 7, d = 5) => {
  const pts: string[] = [];
  const edge = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number) => {
    for (let i = 0; i < teeth * 2; i++) {
      const t = i / (teeth * 2),
        inset = i % 2 ? d : 0;
      pts.push(`${x0 + (x1 - x0) * t + nx * inset}% ${y0 + (y1 - y0) * t + ny * inset}%`);
    }
  };
  edge(0, 0, 100, 0, 0, 1);
  edge(100, 0, 100, 100, -1, 0);
  edge(100, 100, 0, 100, 0, -1);
  edge(0, 100, 0, 0, 1, 0);
  return `clip-path:polygon(${pts.join(',')})`;
};

const TEXTURES: Record<string, string> = {
  twill: `background:#2d3a4f;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0 2px,transparent 2px 6px)`,
  linen: `background:#d9cbb0;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.24) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(60,40,20,.09) 0 1px,transparent 1px 5px)`,
  stripe: `background:#f3f1ec;background-image:repeating-linear-gradient(90deg,transparent 0 12px,#7c9bb5 12px 15px)`,
  gingham: `background:#fff;background-image:linear-gradient(90deg,rgba(201,120,74,.5) 50%,transparent 50%),linear-gradient(rgba(201,120,74,.5) 50%,transparent 50%);background-size:18px 18px`,
  flannel: `background:#8d8f93;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.1) 0 1px,transparent 1px 3px),repeating-linear-gradient(45deg,rgba(0,0,0,.09) 0 1px,transparent 1px 4px)`,
  rib: `background:#c9784a;background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.14) 0 3px,transparent 3px 8px)`,
};

/** stitched (dotted-stroke) garment and production icons */
const ICONS: Record<string, string> = {
  scissors: 'M31 70 A10 10 0 1 1 30.9 70 M69 70 A10 10 0 1 1 68.9 70 M37 62 L72 20 M63 62 L28 20',
  hanger: 'M43 27 A7 7 0 1 1 50 34 V41 L15 67 H85 L50 41',
  needle: 'M24 80 L72 24 M68 26 A4 4 0 1 1 67.9 26 M72 22 C92 36 58 58 82 82',
  tshirt:
    'M36 22 L18 32 L12 48 L26 54 L30 48 V82 H70 V48 L74 54 L88 48 L82 32 L64 22 C60 31 40 31 36 22 Z',
  parcel: 'M18 36 L50 22 L82 36 V70 L50 84 L18 70 Z M18 36 L50 50 L82 36 M50 50 V84',
  plane: 'M14 50 L86 22 L68 80 L48 58 Z M48 58 L86 22 M48 58 V76 L58 66',
  calendar: 'M20 28 H80 V82 H20 Z M20 44 H80 M36 18 V34 M64 18 V34',
  button:
    'M50 20 A30 30 0 1 1 49.9 20 M42 42 A3 3 0 1 1 41.9 42 M58 42 A3 3 0 1 1 57.9 42 M42 58 A3 3 0 1 1 41.9 58 M58 58 A3 3 0 1 1 57.9 58',
  ruler: 'M16 66 L66 16 L84 34 L34 84 Z M30 52 L37 59 M38 44 L45 51 M46 36 L53 43 M54 28 L61 35',
};
const iconSvg = (k: string, size: number, stroke: string) =>
  `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><path d="${ICONS[k]}" fill="none" stroke="${stroke}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.01 8.5"/></svg>`;

type JobType =
  'trend' | 'techpack' | 'call' | 'sample' | 'fabrics' | 'labdips' | 'costing' | 'tracker';
type SmallType = 'note' | 'icon' | 'swatch' | 'fabric' | 'chip';
type CardType = JobType | SmallType;
type Card = {
  type: CardType;
  w: number;
  h: number;
  rz: number;
  p: Vec;
  hero?: boolean;
  bg?: string;
  fg?: string;
  col?: string;
  text?: string;
  icon?: string;
  flag?: boolean;
  el?: HTMLDivElement;
  hv?: number;
};

const swatchCard = (texture: string, name: string, weight: string, r: number, x: number) =>
  `<div style="position:absolute;left:50%;bottom:24px;width:160px;height:244px;margin-left:-80px;transform:translateX(${x}px) rotate(${r}deg);transform-origin:50% 100%;background:#fff;border-radius:12px;padding:8px;box-shadow:0 8px 18px rgba(24,29,38,.16)">
    <div style="height:174px;${TEXTURES[texture]};${pinked(8, 3)}"></div>
    <div style="margin-top:10px;${sans(600, 19)}">${name}</div>
    <div style="margin-top:4px;${mono(13)}">${weight}</div></div>`;

const ART: Record<CardType, (w: number, h: number, o: Card) => string> = {
  /* ---- the eight jobs (400×500) ---- */
  trend: () => `
    <div style="position:absolute;inset:0;padding:30px;display:flex;flex-direction:column">
      ${header('Trend report', 'p.14/62')}
      <div style="margin-top:26px;${sans(600, 60, INK, 'line-height:.94;letter-spacing:-.05em')}">Quiet<br>utility.</div>
      <div style="margin-top:28px;display:flex;gap:8px;flex:1">${[
        '#8a9a7b',
        '#c9784a',
        '#2d3a4f',
        '#e7dcc6',
        '#9b3d23',
      ]
        .map((c) => `<div style="flex:1;border-radius:10px;background:${c}"></div>`)
        .join('')}</div>
      <div style="margin-top:16px;${mono(14)}">SS27 · colour &amp; mood</div>
    </div>
    <div style="position:absolute;right:20px;top:112px;transform:rotate(6deg);background:${YELLOW};padding:14px 16px;border-radius:4px;box-shadow:0 6px 14px rgba(24,29,38,.18);${sans(600, 22, INK, 'line-height:1.05;letter-spacing:-.02em')}">Read by<br>Monday?</div>`,

  techpack: () => `
    <div style="position:absolute;inset:0;background-image:linear-gradient(#eef2f7 1px,transparent 1px),linear-gradient(90deg,#eef2f7 1px,transparent 1px);background-size:20px 20px"></div>
    <div style="position:absolute;inset:0;padding:30px;display:flex;flex-direction:column">
      ${header('Tech pack', 'v4')}
      <svg viewBox="0 0 320 260" style="width:100%;margin-top:22px;overflow:visible">
        <g fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <path d="M128 28 L84 44 L46 196 L72 204 L98 104 L100 236 L200 236 L202 104 L228 204 L254 196 L216 44 L172 28 Q150 50 128 28 Z"/>
          <path d="M128 28 L150 52 L136 64 Z M172 28 L150 52 L164 64 Z"/>
          <path d="M150 52 V236"/>
          <rect x="110" y="150" width="30" height="34" rx="2"/><rect x="166" y="150" width="30" height="34" rx="2"/>
        </g>
        <g fill="${INK}">${[84, 118, 152, 200].map((y) => `<circle cx="157" cy="${y}" r="3.6"/>`).join('')}</g>
        <g stroke="${CORAL}" stroke-width="2.2" fill="none" stroke-linecap="round">
          <path d="M101 124 H199 M101 117 V131 M199 117 V131"/>
          <path d="M286 44 V236 M279 44 H293 M279 236 H293"/>
          <path d="M70 38 L32 190"/><circle cx="70" cy="38" r="3" fill="${CORAL}"/><circle cx="32" cy="190" r="3" fill="${CORAL}"/>
        </g>
        <g font-family="var(--font-ibm-plex-mono),monospace" font-size="17" font-weight="600" fill="${CORAL}">
          <text x="110" y="115">A</text><text x="296" y="146">B</text><text x="28" y="116">C</text>
        </g>
      </svg>
      <div style="margin-top:auto;display:flex;justify-content:space-between;${mono(16, INK)}"><span>A 56.5</span><span>B 72.0</span><span>C 64.0</span></div>
    </div>`,

  call: () => {
    const row = (content: string) =>
      `<div style="display:flex;align-items:center;gap:12px;background:${INK_SOFT};border-radius:12px;padding:14px 16px;white-space:nowrap;overflow:hidden;${sans(500, 20, '#fff', 'letter-spacing:-.015em')}">${content}</div>`;
    return `
    <div style="position:absolute;inset:0;padding:30px;display:flex;flex-direction:column">
      ${header('Calendar', 'Tue', 'rgba(255,255,255,.6)', '#fff')}
      <div style="margin-top:18px;${sans(600, 96, '#fff', 'letter-spacing:-.06em;line-height:.88')}">07:30</div>
      <div style="margin-top:16px;${sans(600, 32, '#fff')}">Factory call</div>
      <div style="margin-top:8px;${sans(400, 20, 'rgba(255,255,255,.72)', 'letter-spacing:-.01em')}">Sampling update · 45 min</div>
      <div style="margin-top:auto;display:grid;gap:10px">
        ${row(`<span style="width:12px;height:12px;border-radius:50%;background:${PEACH};flex:none"></span>3 missed calls`)}
        ${row(`<span style="${mono(13, 'rgba(255,255,255,.55)')}">Mail</span>Re: Re: Re: sample delay`)}
        ${row(`<span style="${mono(13, 'rgba(255,255,255,.55)')}">Chat</span>Mill: fabric ships Friday`)}
      </div>
    </div>`;
  },

  sample: () => `
    <svg viewBox="0 0 400 500" style="position:absolute;inset:0;width:100%;height:100%"><path d="M204 104 C188 66 236 46 216 0" fill="none" stroke="${INK}" stroke-width="2.4"/></svg>
    <div style="position:absolute;left:52px;top:76px;width:296px;height:384px;background:#fff;border-radius:20px;transform:rotate(-4deg);box-shadow:0 10px 24px rgba(24,29,38,.14);padding:62px 28px 26px;box-sizing:border-box">
      <div style="position:absolute;left:50%;top:16px;width:26px;height:26px;margin-left:-13px;border-radius:50%;border:3px solid ${INK};background:${MINT};box-sizing:border-box"></div>
      <div style="${mono(15)}">Sample · fit 3</div>
      <div style="display:flex;align-items:baseline;gap:14px;margin-top:4px"><span style="${sans(600, 112, INK, 'letter-spacing:-.06em;line-height:1')}">v3</span><span style="${sans(500, 34, 'rgba(24,29,38,.58)', 'text-decoration:line-through')}">v2</span></div>
      <div style="margin-top:16px;display:grid;gap:12px">${[
        'Raise armhole 1 cm',
        'Sleeve −2 cm',
        'Lower the pockets',
      ]
        .map(
          (t) =>
            `<div style="display:flex;gap:10px;align-items:center;${sans(500, 21, INK, 'letter-spacing:-.015em;line-height:1.15')}"><span style="width:14px;height:3px;background:${CORAL};flex:none"></span>${t}</div>`
        )
        .join('')}</div>
    </div>`,

  fabrics: () => `
    <div style="position:absolute;inset:0;padding:30px">
      ${header('Fabric options', '4 / 11 in')}
      <div style="margin-top:16px;${sans(600, 40, INK, 'line-height:1')}">Pick one<br>by Thursday.</div>
    </div>
    ${swatchCard('linen', 'Linen', '180 gsm', -13, -72)}
    ${swatchCard('gingham', 'Gingham', '140 gsm', 13, 72)}
    ${swatchCard('twill', 'Twill', '280 gsm', -1, 0)}`,

  labdips: () => {
    const dips = [
      { c: '#6f8f6a', k: 'A' },
      { c: '#5f8a73', k: 'B', ok: true },
      { c: '#8f9a4f', k: 'C', note: 'too yellow' },
    ];
    return `
    <div style="position:absolute;inset:0;padding:30px;display:flex;flex-direction:column">
      ${header('Lab dips', 'Round 2', 'rgba(255,255,255,.6)', '#fff')}
      <div style="margin-top:18px;${sans(600, 46, '#fff', 'line-height:1')}">Which<br>green?</div>
      <div style="margin-top:auto;display:flex;justify-content:space-between">${dips
        .map(
          (
            d
          ) => `<div style="width:100px;display:flex;flex-direction:column;align-items:center;gap:10px">
            <div style="position:relative;width:96px;height:96px;border-radius:50%;background:${d.c}">${
              d.ok
                ? `<div style="position:absolute;right:-4px;top:-4px;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M4 10.5 L8.2 14.5 L16 6" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`
                : ''
            }</div>
            <div style="${mono(16, '#fff')}">${d.k}</div>
            <div style="height:18px;${mono(12, PEACH, 'letter-spacing:.04em')}">${d.note ?? ''}</div></div>`
        )
        .join('')}</div>
      <div style="margin-top:18px;align-self:flex-start;border:2px solid ${PEACH};border-radius:999px;padding:9px 16px;${sans(600, 19, PEACH, 'letter-spacing:-.01em')}">Approve by Fri</div>
    </div>`;
  },

  costing: () => `
    <div style="position:absolute;inset:0;padding:30px;display:flex;flex-direction:column">
      ${header('Costing', 'MW-0412')}
      <div style="margin-top:24px;display:grid;gap:14px">${[
        ['Fabric', '8.60'],
        ['Trims', '1.90'],
        ['Make', '9.80'],
        ['Freight', '1.80'],
      ]
        .map(
          ([k, v]) =>
            `<div style="display:flex;align-items:baseline;gap:10px;${sans(500, 23, INK, 'letter-spacing:-.015em')}"><span>${k}</span><span style="flex:1;border-bottom:2px dotted rgba(24,29,38,.3)"></span><span style="font-variant-numeric:tabular-nums">${v}</span></div>`
        )
        .join('')}</div>
      <div style="margin-top:auto;border-top:2px solid ${INK};padding-top:16px;display:flex;justify-content:space-between;align-items:flex-end">
        <div><div style="${mono(14)}">Quote</div><div style="margin-top:6px;${sans(600, 54, INK, 'letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums')}">22.10</div></div>
        <div style="text-align:right"><div style="${mono(14)}">Target</div><div style="margin-top:6px;${sans(500, 32, BODY, 'letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums')}">18.40</div></div>
      </div>
      <div style="margin-top:16px;align-self:flex-start;background:${CORAL};border-radius:999px;padding:8px 15px;${sans(600, 18, '#fff', 'letter-spacing:-.01em')}">+3.70 over target</div>
    </div>`,

  tracker: () => {
    const steps: [string, 'done' | 'late' | 'todo'][] = [
      ['Fabric in', 'done'],
      ['Cutting', 'done'],
      ['Sewing', 'late'],
      ['Finishing', 'todo'],
      ['QC', 'todo'],
      ['Ship', 'todo'],
    ];
    const dot = (s: string) =>
      s === 'done'
        ? `<span style="width:24px;height:24px;border-radius:50%;background:${INK};display:grid;place-items:center;flex:none"><svg viewBox="0 0 20 20" width="14" height="14"><path d="M4 10.5 L8.2 14.5 L16 6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`
        : s === 'late'
          ? `<span style="width:24px;height:24px;border-radius:50%;background:${CORAL};flex:none;box-shadow:0 0 0 5px rgba(170,45,0,.16)"></span>`
          : `<span style="width:24px;height:24px;border-radius:50%;border:2.5px solid #9297a0;background:#fff;box-sizing:border-box;flex:none"></span>`;
    return `
    <div style="position:absolute;inset:0;padding:30px;display:flex;flex-direction:column">
      ${header('Production', 'PO 2231')}
      <div style="margin-top:18px;${sans(500, 20, BODY, 'letter-spacing:-.01em')}">Ex-factory <span style="text-decoration:line-through">14 Mar</span></div>
      <div style="margin-top:6px;${sans(600, 60, INK, 'letter-spacing:-.05em;line-height:1')}">20 Mar</div>
      <div style="margin-top:auto;position:relative;display:grid;gap:13px">
        <div style="position:absolute;left:11px;top:12px;bottom:12px;width:2px;background:#dddddd"></div>
        ${steps
          .map(
            ([label, s]) =>
              `<div style="position:relative;display:flex;align-items:center;gap:14px;${sans(s === 'todo' ? 500 : 600, 21, s === 'todo' ? BODY : INK, 'letter-spacing:-.015em')}">${dot(s)}${label}${
                s === 'late'
                  ? `<span style="margin-left:auto;background:${CORAL};border-radius:999px;padding:4px 11px;${sans(600, 15, '#fff', 'letter-spacing:0')}">6 days late</span>`
                  : ''
              }</div>`
          )
          .join('')}
      </div>
    </div>`;
  },

  /* ---- the to-do list's to-do list (small cards, sized by w) ---- */
  note: (w, _h, o) => `
    <div style="position:absolute;inset:0;padding:${w * 0.12}px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="width:${w * 0.13}px;height:${w * 0.13}px;border:${Math.max(2, w * 0.018)}px solid ${INK};border-radius:${w * 0.025}px;box-sizing:border-box"></span>
        ${o.flag ? `<span style="width:${w * 0.1}px;height:${w * 0.1}px;border-radius:50%;background:${CORAL}"></span>` : ''}
      </div>
      <div style="font:600 ${w * 0.16}px/1.02 ${SANS};letter-spacing:-.035em;color:${INK}">${(o.text ?? '').replace(/\n/g, '<br>')}</div>
    </div>`,
  icon: (w, _h, o) => iconSvg(o.icon ?? 'scissors', w * 0.72, o.fg ?? '#f2f2f2'),
  swatch: (w, _h, o) => `
    <div style="position:absolute;inset:${w * 0.06}px;display:flex;flex-direction:column">
      <div style="flex:1;border-radius:${w * 0.03}px;background:${o.col}"></div>
      <div style="margin-top:${w * 0.08}px;height:${w * 0.04}px;width:62%;background:rgba(24,29,38,.2);border-radius:9px"></div>
      <div style="margin-top:${w * 0.035}px;height:${w * 0.04}px;width:38%;background:rgba(24,29,38,.12);border-radius:9px"></div>
      <div style="height:${w * 0.05}px"></div>
    </div>`,
  fabric: (_w, _h, o) =>
    `<div style="position:absolute;inset:0;${TEXTURES[o.text ?? 'twill']};${pinked(6, 4)}"></div>`,
  chip: (w, _h, o) =>
    `<span style="font:600 ${w * 0.17}px/1 ${MONO};letter-spacing:.02em;color:${INK};background:#fff;padding:${w * 0.07}px ${w * 0.07}px;border-radius:${w * 0.04}px;white-space:nowrap">${o.text}</span>`,
};

/** the eight jobs that pile up — order matches the copy: trend reports, tech packs, factory calls, sample revisions… */
export const JOBS = [
  'Trend report',
  'Tech pack',
  'Factory call',
  'Sample revision',
  'Fabric options',
  'Lab dips',
  'Costing',
  'Production tracker',
] as const;
const HEROES: Omit<Card, 'p'>[] = [
  { type: 'trend', bg: WARM, w: 400, h: 500, rz: -1.5 },
  { type: 'techpack', bg: PAPER, w: 400, h: 500, rz: 0.8 },
  { type: 'call', bg: INK, w: 400, h: 500, rz: -0.8 },
  { type: 'sample', bg: MINT, w: 400, h: 500, rz: 1.2 },
  { type: 'fabrics', bg: SAND, w: 400, h: 500, rz: -0.6 },
  { type: 'labdips', bg: INK, w: 400, h: 500, rz: 1 },
  { type: 'costing', bg: PEACH_SAND, w: 400, h: 500, rz: -1.2 },
  { type: 'tracker', bg: PAPER, w: 400, h: 500, rz: 0.6 },
];

const NOTES = [
  'Chase\ntrims',
  'Approve\nlab dip',
  'Book fit\nmodel',
  '404:\nextra\nhands',
  'Confirm\nMOQ',
  'Update\nBOM',
  'Grade\nsizes',
  'Care\nlabels',
  'Re: Re:\nsample',
  'Courier\n4pm',
  'Fit\ncomments',
  'Mill\nquote?',
  'Wash\ntest',
  'Zip\ncolour?',
  '404:\nextra\nhands',
  'Hang\ntags',
  'QC\nreport',
  'Revise\ncosting',
];
const NOTE_COLOURS = [YELLOW, PAPER, SAND, MINT, SKY, PEACH_SAND];
const CHIPS = ['v3', 'SS27', 'PO 2231', 'MOQ 300', 'TP-04', 'AW26', 'FIT 2', 'DIP C', 'QC'];
const TYPES: SmallType[] = [
  'note',
  'note',
  'note',
  'note',
  'note',
  'note',
  'note',
  'icon',
  'icon',
  'icon',
  'icon',
  'swatch',
  'swatch',
  'swatch',
  'fabric',
  'fabric',
  'fabric',
  'chip',
  'chip',
];
const P = 2; // camera distance / sphere radius
const NS = 64; // small-card slots on the sphere

/** builds the same field every time (seeded) */
function buildCards(): Card[] {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const heroes: Card[] = HEROES.map((o, i) => ({ ...o, p: fib(8, i, 1.1), hero: true }));
  const icons = Object.keys(ICONS),
    textures = Object.keys(TEXTURES);
  let nNote = 0,
    nChip = 0,
    nIcon = 0,
    nFabric = 0;
  const small: Card[] = [];
  for (let i = 0; i < NS; i++) {
    const p = fib(NS, i, 0.37);
    p.x += (rnd() - 0.5) * 0.08;
    p.y += (rnd() - 0.5) * 0.08;
    p.z += (rnd() - 0.5) * 0.08;
    const q = norm(p);
    if (heroes.some((h) => dot(h.p, q) > 0.9)) continue; // keep air around each hero
    const type = TYPES[Math.floor(rnd() * TYPES.length)]!;
    const w =
      type === 'chip' ? 175 + rnd() * 35 : type === 'note' ? 130 + rnd() * 70 : 110 + rnd() * 110;
    const h =
      type === 'chip'
        ? w * 0.55
        : type === 'note'
          ? w * (0.98 + rnd() * 0.08)
          : w * (1.08 + rnd() * 0.3);
    const o: Card = { type, w, h, p: q, rz: (rnd() - 0.5) * 9 };
    if (type === 'note') {
      o.text = NOTES[nNote++ % NOTES.length];
      o.bg = NOTE_COLOURS[Math.floor(rnd() * NOTE_COLOURS.length)];
      o.flag = rnd() < 0.3; // overdue
    } else if (type === 'icon') {
      o.icon = icons[nIcon++ % icons.length];
      const dark = rnd() < 0.7;
      o.bg = dark ? INK : SAND;
      o.fg = dark ? '#f2f2f2' : INK;
    } else if (type === 'swatch') {
      o.bg = PAPER;
      o.col = GARMENT[Math.floor(rnd() * GARMENT.length)];
    } else if (type === 'fabric') {
      o.bg = 'transparent';
      o.text = textures[nFabric++ % textures.length];
    } else {
      o.bg = INK;
      o.text = CHIPS[nChip++ % CHIPS.length];
    }
    small.push(o);
  }
  return [...heroes, ...small];
}

const CSS = `
.csph{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:transparent;contain:strict;user-select:none;-webkit-user-select:none;outline:none;touch-action:pan-y;cursor:grab}
.csph.grabbing{cursor:grabbing}
.csph:focus-visible{outline:2px solid ${INK};outline-offset:-2px}
.csph-c{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform,opacity;overflow:hidden;backface-visibility:hidden;box-sizing:border-box}
.csph-hero{box-shadow:inset 0 0 0 1px rgba(24,29,38,.07)}
.csph-icon,.csph-chip{display:grid;place-items:center}
@media (prefers-reduced-motion:reduce){.csph-c{will-change:auto}}
`;

export default function CardSphere({ onSettle, className, style }: CardSphereProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cb = useRef({ onSettle });
  useEffect(() => {
    cb.current = { onSettle };
  }, [onSettle]);

  useEffect(() => {
    const root = rootRef.current!;
    const ALL = buildCards();
    const heroes = ALL.filter((o) => o.hero);
    for (const o of ALL) {
      const e = document.createElement('div');
      e.className = 'csph-c csph-' + o.type + (o.hero ? ' csph-hero' : '');
      e.setAttribute('aria-hidden', 'true');
      e.style.width = o.w + 'px';
      e.style.height = o.h + 'px';
      e.style.borderRadius = (o.hero ? 22 : Math.max(6, o.w * 0.06)) + 'px';
      if (o.bg) e.style.background = o.bg;
      e.innerHTML = ART[o.type](o.w, o.h, o);
      (e as HTMLDivElement & { _o?: Card })._o = o;
      root.appendChild(e);
      o.el = e;
      o.hv = 1;
    }

    let W = 0,
      H = 0,
      u = 1,
      F = 1,
      Ax = 1,
      Ay = 1;
    const size = () => {
      const r = root.getBoundingClientRect();
      W = r.width;
      H = r.height;
      u = Math.min(W, H * 0.8) / 720;
      F = 502 * u;
      // stretch the sphere into an ellipsoid that fills the frame
      Ax = Math.max(1, (W / 2 / (F * 0.577)) * 0.97);
      Ay = Math.max(1, (H / 2 / (F * 0.577)) * 0.97);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);

    const FRONT = V(0, 0, 1);
    let rot = qbetween(heroes[0]!.p, FRONT);
    let wv = V(0, 0, 0);
    let drag: { x: number; y: number; moved: number; card: Card | null } | null = null;
    let snap: { from: Quat; to: Quat; t0: number; ms: number; hero: number } | null = null;
    let hover: Card | null = null,
      lastInput = 0,
      settled = true; // settled: at rest, no snap needed

    const startSnap = (target?: Card | null) => {
      const sp = Math.hypot(wv.x, wv.y, wv.z);
      const ahead = sp > 0 ? qnorm(qmul(qaxis(wv, Math.min(2.4, sp * 0.3)), rot)) : rot;
      let best = target || heroes[0]!,
        bz = -2;
      if (!target)
        for (const h of heroes) {
          const z = qrot(ahead, h.p).z;
          if (z > bz) {
            bz = z;
            best = h;
          }
        }
      const to = qnorm(qmul(qbetween(qrot(rot, best.p), FRONT), rot));
      const ang =
        2 *
        Math.acos(
          clamp(Math.abs(rot[0] * to[0] + rot[1] * to[1] + rot[2] * to[2] + rot[3] * to[3]))
        );
      snap = {
        from: rot,
        to,
        t0: performance.now(),
        ms: 420 + ang * 260,
        hero: heroes.indexOf(best),
      };
      settled = false;
    };

    const render = (dt: number) => {
      const cx = W / 2,
        cy = H / 2;
      if (!drag && !snap) {
        const sp = Math.hypot(wv.x, wv.y, wv.z);
        if (sp > 0.02) {
          rot = qnorm(qmul(qaxis(wv, sp * dt), rot));
          const k = Math.pow(0.88, dt * 30);
          wv = V(wv.x * k, wv.y * k, wv.z * k);
        }
        if (!settled && sp < 1.6 && performance.now() - lastInput > 60) startSnap();
      }
      if (snap) {
        const t = clamp((performance.now() - snap.t0) / snap.ms);
        rot = qslerp(snap.from, snap.to, SETTLE(t));
        if (t >= 1) {
          const h = snap.hero;
          snap = null;
          wv = V(0, 0, 0);
          settled = true;
          cb.current.onSettle?.(h);
        }
      }
      for (const o of ALL) {
        const e = o.el!;
        const q = qrot(rot, o.p),
          d = P - q.z,
          s = 1 / d;
        const sx = cx + q.x * F * s * Ax,
          sy = cy - q.y * F * s * Ay;
        const k = clamp((q.z - 0.2) / 0.55);
        const hf = o.hero ? lerp(0.5, 1, k * k * (3 - 2 * k)) : 0.5; // heroes grow only near the front
        const sc = s * u * hf;
        const ry = Math.atan2(q.x, Math.max(0.2, q.z)) * 57.3 * 0.35,
          rx = Math.atan2(q.y, Math.max(0.2, q.z)) * 57.3 * 0.35;
        o.hv = lerp(o.hv ?? 1, o === hover ? 1.04 : 1, 1 - Math.pow(0.001, dt));
        const ew = o.w * sc * o.hv,
          eh = o.h * sc * o.hv;
        if (sx + ew < -40 || sx - ew > W + 40 || sy + eh < -40 || sy - eh > H + 40) {
          if (e.style.display !== 'none') e.style.display = 'none';
          continue;
        }
        if (e.style.display === 'none') e.style.display = '';
        e.style.transform = `translate(${sx}px,${sy}px) scale(${sc * o.hv}) perspective(${o.w * 2.6}px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${o.rz}deg) translate(${-o.w / 2}px,${-o.h / 2}px)`;
        e.style.zIndex = String(Math.round((3 - d) * 1000));
        e.style.opacity = String(o.hero ? clamp((q.z + 0.9) / 0.3) : clamp((q.z + 0.8) / 0.35));
      }
    };

    const samples: [number, number, number][] = [];
    const turn = (dx: number, dy: number) => {
      const ang = Math.hypot(dx / Ax, dy / Ay) / (F * 0.5);
      if (ang > 0) rot = qnorm(qmul(qaxis(V(dy / Ay, dx / Ax, 0), ang), rot));
    };
    const flick = (vx: number, vy: number) => {
      const k = 1 / (F * 0.5);
      wv = V((vy / Ay) * k, (vx / Ax) * k, 0);
    };
    const cardAt = (t: EventTarget | null) =>
      ((t as Element | null)?.closest?.('.csph-c') as (HTMLElement & { _o?: Card }) | null)?._o ??
      null;

    const onDown = (e: PointerEvent) => {
      root.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, moved: 0, card: cardAt(e.target) }; // read before pointer capture retargets events
      snap = null;
      wv = V(0, 0, 0);
      settled = false;
      samples.length = 0;
      root.classList.add('grabbing');
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) {
        hover = cardAt(e.target);
        return;
      }
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      turn(dx, dy);
      const now = performance.now();
      samples.push([now, dx, dy]);
      while (samples.length && now - samples[0]![0] > 90) samples.shift();
    };
    const onUp = () => {
      if (!drag) return;
      root.classList.remove('grabbing');
      const { moved, card } = drag;
      drag = null;
      lastInput = performance.now();
      if (moved < 6) {
        startSnap(card?.hero ? card : null);
        return;
      } // click → bring it to the front
      const span =
        samples.length > 1
          ? Math.max(0.016, (samples[samples.length - 1]![0] - samples[0]![0]) / 1000)
          : 0.016;
      flick(
        samples.reduce((a, s) => a + s[1], 0) / span,
        samples.reduce((a, s) => a + s[2], 0) / span
      );
    };
    const onLeave = () => {
      if (!drag) hover = null;
    };
    const onWheel = (e: WheelEvent) => {
      if (!e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;
      e.preventDefault();
      snap = null;
      settled = false;
      const dx = -(e.shiftKey ? e.deltaY : e.deltaX),
        dy = e.shiftKey ? 0 : -e.deltaY;
      turn(dx * 0.6, dy * 0.6);
      flick(dx * 9, dy * 9);
      lastInput = performance.now() + 90;
    };
    const onKey = (e: KeyboardEvent) => {
      const m = (
        { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<
          string,
          number[]
        >
      )[e.key];
      if (m) {
        e.preventDefault();
        snap = null;
        settled = false;
        flick(-m[0]! * 1500 * u, -m[1]! * 1500 * u);
        lastInput = performance.now();
      }
    };
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('wheel', onWheel, { passive: false });
    root.addEventListener('keydown', onKey);

    let raf = 0,
      last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) render(dt);
    };
    render(0);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('wheel', onWheel);
      root.removeEventListener('keydown', onKey);
      ALL.forEach((o) => o.el?.remove());
    };
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <div
        ref={rootRef}
        className={['csph', className].filter(Boolean).join(' ')}
        style={style}
        tabIndex={0}
        role="application"
        aria-label="Collection to-do cards: trend reports, tech packs, factory calls and more. Drag, scroll or use the arrow keys to turn."
      />
    </>
  );
}
