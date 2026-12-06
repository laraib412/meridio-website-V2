'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type Palette = {
  base: [number, number, number];
  mid: [number, number, number];
  cloud: [number, number, number];
  accent: [number, number, number];
  seed: number;
  fallback: string;
};

export const measurePalettes = {
  partners: {
    base: [0.22, 0.51, 0.37],
    mid: [0.47, 0.72, 0.54],
    cloud: [0.94, 0.98, 0.91],
    accent: [0.82, 0.87, 0.44],
    seed: 7.83,
    fallback: 'radial-gradient(120% 110% at 85% 18%, #eaf8df, #70b986 46%, #347b55)',
  },
  intelligence: {
    base: [0.15, 0.52, 0.98],
    mid: [0.42, 0.72, 1],
    cloud: [0.95, 0.97, 1],
    accent: [0.92, 0.64, 0.94],
    seed: 1.37,
    fallback: 'radial-gradient(120% 110% at 85% 18%, #f2f8ff, #6bb8ff 46%, #2388ff)',
  },
  fob: {
    base: [0.9, 0.38, 0.18],
    mid: [0.98, 0.66, 0.4],
    cloud: [1, 0.96, 0.9],
    accent: [1, 0.86, 0.56],
    seed: 13.45,
    fallback: 'radial-gradient(120% 110% at 85% 18%, #fff7eb, #faab67 46%, #d86436)',
  },
  leadTime: {
    base: [0.43, 0.27, 0.93],
    mid: [0.65, 0.52, 0.98],
    cloud: [0.96, 0.95, 1],
    accent: [0.98, 0.65, 0.82],
    seed: 10.61,
    fallback: 'radial-gradient(120% 110% at 85% 18%, #f6f3ff, #a685fa 46%, #6e45ed)',
  },
} satisfies Record<string, Palette>;

const vertexShader = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const fragmentShader = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_hover;
uniform vec3 u_baseColor;
uniform vec3 u_midColor;
uniform vec3 u_cloudColor;
uniform vec3 u_accentColor;
uniform float u_seed;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}
void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);
  float t = u_time * 0.22;
  vec2 delta = p - m;
  float dist = length(delta);
  float influence = exp(-dist * dist * 5.2) * u_hover;
  float angle = influence * 0.85;
  float s = sin(angle);
  float c = cos(angle);
  vec2 swirled = mat2(c, -s, s, c) * delta + m;
  vec2 flowCoord = mix(p, swirled, 0.65) * 1.85 + vec2(u_seed, u_seed * 0.63);
  vec2 q = vec2(
    fbm(flowCoord + vec2(t * 0.55, -t * 0.35)),
    fbm(flowCoord + vec2(-t * 0.42 + 4.2, t * 0.48 + 1.8))
  );
  vec2 r = vec2(
    fbm(flowCoord + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.28, t * 0.18)),
    fbm(flowCoord + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.24, t * 0.31))
  );
  float f = fbm(flowCoord + 2.15 * r);
  vec3 col = mix(u_baseColor, u_midColor, smoothstep(0.18, 0.72, f));
  float cloudMask = smoothstep(0.46, 0.88, f * 0.72 + q.x * 0.42);
  float rightBias = smoothstep(-0.35, 0.85, uv.x * 0.75 + (1.0 - uv.y) * 0.25);
  float finalCloud = clamp(cloudMask * mix(0.42, 0.96, rightBias), 0.0, 0.92);
  col = mix(col, u_cloudColor, finalCloud * 0.82);
  float pointerBloom = exp(-dist * dist * 11.5) * u_hover;
  float caustic = smoothstep(0.35, 0.85, r.x) * pointerBloom;
  col = mix(col, u_accentColor, clamp(pointerBloom * 0.45 + caustic * 0.38, 0.0, 0.72));
  float textGuard = (1.0 - smoothstep(0.0, 0.72, uv.x)) * 0.16;
  col = mix(col, u_baseColor * 0.86, textGuard);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export function FluidAura({
  palette,
  active,
  pointer,
  reducedMotion,
}: {
  palette: Palette;
  active: boolean;
  pointer: React.RefObject<{ x: number; y: number; inside: boolean }>;
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const activeRef = useRef(active);
  activeRef.current = active;
  const reducedRef = useRef(reducedMotion);
  reducedRef.current = reducedMotion;
  const startRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
    } catch {
      /* CSS fallback below */
    }
    if (!gl) {
      setFailed(true);
      return;
    }
    const context = gl;
    function compile(type: number, source: string) {
      const shader = context.createShader(type);
      if (!shader) return null;
      context.shaderSource(shader, source);
      context.compileShader(shader);
      if (context.getShaderParameter(shader, context.COMPILE_STATUS)) return shader;
      context.deleteShader(shader);
      return null;
    }
    const vertex = compile(context.VERTEX_SHADER, vertexShader);
    const fragment = compile(context.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) {
      if (vertex) context.deleteShader(vertex);
      if (fragment) context.deleteShader(fragment);
      setFailed(true);
      return;
    }
    const program = context.createProgram();
    if (!program) {
      context.deleteShader(vertex);
      context.deleteShader(fragment);
      setFailed(true);
      return;
    }
    context.attachShader(program, vertex);
    context.attachShader(program, fragment);
    context.linkProgram(program);
    context.deleteShader(vertex);
    context.deleteShader(fragment);
    if (!context.getProgramParameter(program, context.LINK_STATUS)) {
      context.deleteProgram(program);
      setFailed(true);
      return;
    }
    const buffer = context.createBuffer();
    if (!buffer) {
      context.deleteProgram(program);
      setFailed(true);
      return;
    }
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(
      context.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      context.STATIC_DRAW
    );
    context.useProgram(program);
    const pos = context.getAttribLocation(program, 'a_position');
    context.enableVertexAttribArray(pos);
    context.vertexAttribPointer(pos, 2, context.FLOAT, false, 0, 0);
    const uniform = (name: string) => context.getUniformLocation(program, name);
    const uTime = uniform('u_time'),
      uRes = uniform('u_resolution'),
      uMouse = uniform('u_mouse'),
      uHover = uniform('u_hover');
    const uBase = uniform('u_baseColor'),
      uMid = uniform('u_midColor'),
      uCloud = uniform('u_cloudColor'),
      uAccent = uniform('u_accentColor'),
      uSeed = uniform('u_seed');
    let raf = 0,
      last = 0,
      elapsed = 0,
      hover = 0,
      mouseX = 0.72,
      mouseY = 0.68,
      fadeUntil = 0;
    function draw() {
      const bounds = canvas!.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2) * 0.75;
      const width = Math.max(1, Math.round(bounds.width * scale));
      const height = Math.max(1, Math.round(bounds.height * scale));
      if (canvas!.width !== width || canvas!.height !== height) {
        canvas!.width = width;
        canvas!.height = height;
      }
      context.viewport(0, 0, width, height);
      context.useProgram(program);
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.vertexAttribPointer(pos, 2, context.FLOAT, false, 0, 0);
      context.uniform1f(uTime, elapsed);
      context.uniform2f(uRes, width, height);
      context.uniform2f(uMouse, mouseX, mouseY);
      context.uniform1f(uHover, hover);
      context.uniform3fv(uBase, palette.base);
      context.uniform3fv(uMid, palette.mid);
      context.uniform3fv(uCloud, palette.cloud);
      context.uniform3fv(uAccent, palette.accent);
      context.uniform1f(uSeed, palette.seed);
      context.drawArrays(context.TRIANGLES, 0, 6);
    }
    function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!reducedRef.current) elapsed += dt;
      const point = pointer.current;
      const blend = 1 - Math.exp(-dt * 7.5);
      mouseX += ((point?.inside ? point.x : 0.72) - mouseX) * blend;
      mouseY += ((point?.inside ? point.y : 0.68) - mouseY) * blend;
      hover += ((activeRef.current && point?.inside ? 1 : 0) - hover) * blend;
      draw();
      if (!reducedRef.current && (activeRef.current || now < fadeUntil || hover > 0.01))
        raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        last = 0;
      }
    }
    startRef.current = () => {
      fadeUntil = performance.now() + 700;
      if (reducedRef.current) {
        draw();
        return;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    draw();
    if (activeRef.current) startRef.current();
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (!raf) draw();
          })
        : null;
    observer?.observe(canvas);
    return () => {
      observer?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      context.deleteBuffer(buffer);
      context.deleteProgram(program);
      startRef.current = () => {};
    };
  }, [palette, pointer]);

  useEffect(() => {
    if (active) startRef.current();
  }, [active]);
  const className = `pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${active ? 'opacity-100' : 'opacity-0'}`;
  if (failed)
    return (
      <div aria-hidden="true" className={className} style={{ background: palette.fallback }} />
    );
  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

export function FluidMeasureTile({
  value,
  label,
  palette,
  active,
  onEnter,
  onLeave,
  onToggle,
}: {
  value: string;
  label: string;
  palette: Palette;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onToggle: () => void;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const pointer = useRef({ x: 0.72, y: 0.68, inside: false });
  return (
    <motion.button
      type="button"
      aria-label={`${value} ${label}`}
      aria-pressed={active}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') onEnter();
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
        onLeave();
      }}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={onToggle}
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[230px] cursor-pointer flex-col justify-between overflow-hidden border-b border-[var(--border-light)] p-6 text-left outline-none last:border-b-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--text-on-light)] sm:min-h-[290px] sm:border-r sm:p-8 sm:even:border-r-0 xl:min-h-[340px] xl:border-b-0 xl:even:border-r xl:last:border-r-0"
    >
      <FluidAura
        palette={palette}
        active={active}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
      <span
        className={`relative z-10 block text-[clamp(3.25rem,5vw,5rem)] leading-none font-normal tracking-[-0.05em] tabular-nums transition-colors duration-500 ${active ? 'text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.13)]' : 'text-[var(--text-on-light)]'}`}
      >
        {value}
      </span>
      <span
        className={`relative z-10 block max-w-[28ch] text-sm leading-[1.5] transition-colors duration-500 sm:text-base ${active ? 'text-white/95 [text-shadow:0_1px_10px_rgba(0,0,0,0.14)]' : 'text-[var(--text-body)]'}`}
      >
        {label}
      </span>
    </motion.button>
  );
}
