"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { LOADER_MS } from "@/components/ui/page-loader";
import { getQuality, lowerQualityIfSlow, onFrame, turnEffectsOff } from "@/lib/effects-quality";
import { createNanoShape, seeded, SHAPE_COUNT } from "@/lib/nano-shapes";
import type { Season } from "@/lib/season";
import { getSeasonColors, hexToRgb, type SeasonColors } from "@/lib/season-colors";

interface Stop {
  /** Centre, as a fraction of the screen. */
  x: number;
  y: number;
  /** Size, as a fraction of the screen's shorter side. */
  size: number;
  /** Lean, in radians. */
  tilt: number;
  opacity: number;
}

// One stop per shape. Scrolling flies the swarm from each stop to the next, and
// after the last it loops back to the second, since the first belongs to the hero.
const wideStops: Stop[] = [
  { x: 0.77, y: 0.46, size: 0.4, tilt: 0.25, opacity: 1 },
  { x: 0.1, y: 0.52, size: 0.4, tilt: 0.5, opacity: 0.75 },
  { x: 0.91, y: 0.48, size: 0.42, tilt: -0.3, opacity: 0.75 },
  { x: 0.5, y: 0.72, size: 0.55, tilt: 0.15, opacity: 0.5 },
  { x: 0.08, y: 0.45, size: 0.42, tilt: -0.4, opacity: 0.7 },
];
const narrowStops: Stop[] = [
  { x: 0.5, y: 0.34, size: 0.5, tilt: 0.25, opacity: 0.9 },
  { x: 0.02, y: 0.5, size: 0.55, tilt: 0.5, opacity: 0.45 },
  { x: 0.98, y: 0.45, size: 0.55, tilt: -0.3, opacity: 0.45 },
  { x: 0.5, y: 0.8, size: 0.7, tilt: 0.15, opacity: 0.35 },
  { x: 0.02, y: 0.4, size: 0.55, tilt: -0.4, opacity: 0.45 },
];

/** Screens of scrolling between one stop and the next. */
const SCREENS_PER_STOP = 1.1;
const RIPPLE_SECONDS = 1.6;
const ASSEMBLE_SECONDS = 2.6;
/** Screens faster than this don't get extra frames. */
const MAX_FPS = 60;
/** Fainter copies drawn slightly in the past, which read as light trails. */
const TRAILS = [
  { delay: 0.09, opacity: 0.4 },
  { delay: 0.18, opacity: 0.18 },
];

const VERTEX = `
attribute vec3 from;
attribute vec3 to;
attribute vec3 fromPath;
attribute vec3 toPath;
attribute vec4 seed;
uniform vec2 screen;
uniform vec2 center;
uniform float size;
uniform float tilt;
uniform float time;
uniform float travel;
uniform float ratio;
uniform float spin;
uniform float assembled;
uniform float flow;
uniform float energy;
uniform vec3 pointer;
uniform vec3 ripple;
uniform vec3 mainColor;
uniform vec3 accentColor;
uniform float opacity;
varying vec4 color;
varying float softness;
varying float heat;

void main() {
  vec2 pixel;
  float depth;
  float glow = 0.0;
  float presence = 1.0;

  if (seed.w < 0.035) {
    // A few particles never join a shape and drift across the whole screen.
    vec2 drift = vec2(sin(time * 0.13 + seed.x * 40.0), cos(time * 0.11 + seed.y * 40.0));
    pixel = (seed.xy + drift * 0.03) * screen;
    pixel.y = mod(pixel.y - time * (4.0 + seed.z * 8.0), screen.y);
    depth = seed.z * 0.8 - 0.5;
  } else {
    // Particles leave one after another, so the swarm streams between shapes.
    float t = smoothstep(0.0, 1.0, clamp(travel * 1.6 - seed.x * 0.6, 0.0, 1.0));
    // Nanobots stream along the structure, fading at each end of their path.
    float trip = fract(seed.y + flow * (0.05 + seed.z * 0.09));
    vec3 p = mix(from + fromPath * trip, to + toPath * trip, t);
    float moving = step(0.0001, dot(mix(fromPath, toPath, t), mix(fromPath, toPath, t)));
    presence = mix(1.0, smoothstep(0.0, 0.12, trip) * smoothstep(1.0, 0.88, trip), moving);
    float flight = sin(t * 3.14159);
    // On arrival the particles spiral in from all around and lock into place.
    float joined = clamp(assembled * 1.7 - seed.z * 0.7, 0.0, 1.0);
    float loose = pow(1.0 - joined, 3.0);
    p += normalize(seed.xyz - 0.5) * loose * (1.5 + seed.x * 2.5);
    float whirl = loose * 3.0;
    p.xz = mat2(cos(whirl), sin(whirl), -sin(whirl), cos(whirl)) * p.xz;
    presence *= smoothstep(0.0, 0.5, joined);
    p += (seed.xyz - 0.5) * flight * 1.2;
    // Bands of energy run through the structure.
    float pulse = pow(0.5 + 0.5 * sin(p.y * 2.6 + p.x * 1.2 - time * 1.5), 10.0);
    p += sin(time * (0.7 + seed.x) + seed.yzx * 6.283) * 0.012;

    float turn = time * 0.16 + spin + flight * 0.9;
    p.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
    float lean = 0.32 + sin(time * 0.17) * 0.08;
    p.yz = mat2(cos(lean), sin(lean), -sin(lean), cos(lean)) * p.yz;
    p.xy = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * p.xy;

    depth = p.z;
    pixel = center + vec2(p.x, -p.y) * size * (3.2 / (3.2 - p.z));
    glow = flight * 0.3 + pulse * 0.55 + energy * 0.35 + loose * 0.4;
  }

  // The pointer parts the swarm like a magnet and sets it swirling.
  vec2 away = pixel - pointer.xy;
  float reach = length(away) + 0.001;
  float field = exp(-reach * reach / 9000.0) * pointer.z;
  pixel += (away / reach) * field * 40.0;
  pixel += vec2(-away.y, away.x) / reach * field * (26.0 + 12.0 * sin(time * 1.7 + seed.x * 6.283));

  vec2 outward = pixel - ripple.xy;
  float distance = length(outward) + 0.001;
  float band = (distance - ripple.z * 620.0) / 70.0;
  float wave = exp(-band * band) * max(0.0, 1.0 - ripple.z / ${RIPPLE_SECONDS.toFixed(1)});
  pixel += (outward / distance) * wave * 34.0;
  glow += field * 0.8 + wave;

  float near = clamp(depth * 0.5 + 0.5, 0.0, 1.0);
  // A few particles are bright atoms; a few float close to the lens, out of focus.
  float atom = step(0.965, seed.z);
  float lens = step(0.9965, seed.x) * step(0.035, seed.w);
  heat = clamp(atom * 0.7 + glow * 0.8, 0.0, 1.0);
  softness = lens;
  gl_Position = vec4(pixel.x / screen.x * 2.0 - 1.0, 1.0 - pixel.y / screen.y * 2.0, 0.0, 1.0);
  // Twice the visible dot, leaving room for its halo.
  float dotSize = 0.95 + near * near * 1.5 + atom * 1.9 + glow * 1.0;
  gl_PointSize = mix(dotSize * 2.4, 13.0 + seed.y * 12.0, lens) * ratio;
  float twinkle = 0.75 + 0.25 * sin(time * (1.5 + seed.x * 2.0) + seed.y * 40.0);
  float light = 0.2 + near * near * 0.75 + atom * 0.25 + glow * 0.45;
  color = vec4(
    mix(accentColor, mainColor, smoothstep(0.2, 0.8, near * 0.5 + seed.y * 0.5)),
    clamp(mix(light * twinkle, 0.16, lens), 0.0, 1.0) * presence * opacity
  );
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 color;
varying float softness;
varying float heat;
uniform float isDark;
void main() {
  float reach = length(gl_PointCoord - 0.5) * 2.0;
  float core = 1.0 - smoothstep(0.3, 0.5, reach);
  float halo = pow(max(0.0, 1.0 - reach), 2.0) * (0.35 + heat * 0.5);
  float blurred = pow(max(0.0, 1.0 - reach * reach), 2.0);
  float shape = mix(min(core + halo, 1.0), blurred, softness);
  // On dark pages the hottest particles burn white at the centre.
  vec3 lit = mix(color.rgb, vec3(1.0), core * heat * 0.75 * isDark);
  gl_FragColor = vec4(lit, 1.0) * color.a * shape;
}`;

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Futuristic particle swarm behind every page. It starts as a carbon molecule
 * and, as the page scrolls, flies from place to place, rebuilding itself as a
 * nanotube, DNA helix, graphene sheet and energy coil.
 */
export function NanoSwarm({ season }: { season: Season }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorsRef = useRef<{ colors: SeasonColors; isDark: boolean } | null>(null);
  const firstStopRef = useRef(0);
  const redrawRef = useRef<(() => void) | null>(null);
  const { resolvedTheme } = useTheme();
  const isHome = usePathname() === "/";

  // Theme, season and page changes are read by the next frame, no restart needed.
  useEffect(() => {
    const isDark = resolvedTheme !== "light";
    colorsRef.current = {
      colors: getSeasonColors(season, isDark),
      isDark,
    };
    // Other pages skip the hero's stop, so the swarm flies aside on navigation.
    firstStopRef.current = isHome ? 0 : 2;
    redrawRef.current?.();
  }, [season, resolvedTheme, isHome]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      // Without a real graphics chip this would crawl; the page's glow is enough.
      failIfMajorPerformanceCaveat: true,
    });
    if (!canvas) return;
    if (!gl) {
      turnEffectsOff();
      return;
    }

    let quality = getQuality();
    if (quality.particles === 0) return;
    const fullCount = window.innerWidth < 768 ? 6500 : 15000;
    const count = Math.round(fullCount * quality.particles);
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = seeded(i, 20);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, pull: 0, active: false };
    const ripple = { x: 0, y: 0, age: RIPPLE_SECONDS };
    const uniforms = new Map<string, WebGLUniformLocation | null>();
    let program: WebGLProgram | null = null;
    let buffers: (WebGLBuffer | null)[] = [];
    let seedBuffer: WebGLBuffer | null = null;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let time = 0;
    let stage = firstStopRef.current;
    let flow = 0;
    let energy = 0;
    // Below zero is waiting: assembly begins as the page loader clears.
    let assembled = -LOADER_MS / 1000 / ASSEMBLE_SECONDS;
    let lastFrame = 0;
    let stopFrames = () => {};
    let wasBusy = false;
    let prepareId = 0;
    let lastTick = 0;
    let lastActive = 0;
    let lateFrames = { total: 0, count: 0 };

    const createBuffer = (data: Float32Array) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buffer;
    };

    const setup = () => {
      program = createProgram(gl);
      uniforms.clear();
      locations.clear();
      if (!program) return;
      buffers = [];
      seedBuffer = createBuffer(seeds);
      gl.enable(gl.BLEND);
    };

    /** Builds a shape the first time it is needed; only the GPU keeps it. */
    const shapeBuffer = (shape: number) =>
      (buffers[shape] ??= createBuffer(createNanoShape(shape, count)));

    /** Gets the next shape ready between frames, before scrolling reaches it. */
    const prepareNext = () => {
      const next = [0, 1, 2, 3, 4].find((shape) => !buffers[shape]);
      if (next === undefined || !program) return;
      shapeBuffer(next);
      prepareId = window.setTimeout(prepareNext, 400);
    };

    const uniform = (name: string) => {
      if (!uniforms.has(name) && program) {
        uniforms.set(name, gl.getUniformLocation(program, name));
      }
      return uniforms.get(name) ?? null;
    };

    const locations = new Map<string, number>();
    const bind = (
      name: string,
      buffer: WebGLBuffer | null,
      size: number,
      stride = 0,
      offset = 0,
    ) => {
      if (!program) return;
      let location = locations.get(name);
      if (location === undefined) {
        location = gl.getAttribLocation(program, name);
        locations.set(name, location);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
    };

    /** Shape for a whole stage: 0, 1, 2, 3, 4, 1, 2, 3, 4, 1… */
    const stopIndex = (whole: number) =>
      whole === 0 ? 0 : ((whole - 1) % (SHAPE_COUNT - 1)) + 1;

    /** Fast scrolling pushes the particles along the structure harder. */
    const flowSpeed = () => 1 + energy * 7;

    const draw = () => {
      if (!program || !colorsRef.current || !width) return;
      const { colors, isDark } = colorsRef.current;
      const stops = width < 768 ? narrowStops : wideStops;
      const whole = Math.floor(stage);
      const fromIndex = stopIndex(whole);
      const toIndex = stopIndex(whole + 1);
      // Rest at each stop for a while, then fly during the middle of the scroll.
      const linear = Math.min(Math.max((stage - whole - 0.3) / 0.45, 0), 1);
      const eased = linear * linear * (3 - 2 * linear);
      const a = stops[fromIndex];
      const b = stops[toIndex];
      const shorter = Math.min(width, height);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      // Light adds up on dark pages; on light pages it has to cover instead.
      gl.blendFunc(gl.ONE, isDark ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program);
      // Each particle is six floats: where it starts and the path it follows.
      const from = shapeBuffer(fromIndex);
      const to = shapeBuffer(toIndex);
      bind("from", from, 3, 24, 0);
      bind("fromPath", from, 3, 24, 12);
      bind("to", to, 3, 24, 0);
      bind("toPath", to, 3, 24, 12);
      bind("seed", seedBuffer, 4);
      gl.uniform2f(uniform("screen"), width, height);
      gl.uniform2f(
        uniform("center"),
        mix(a.x, b.x, eased) * width,
        // A small arc keeps the flight from looking like a straight slide.
        (mix(a.y, b.y, eased) - Math.sin(eased * Math.PI) * 0.08) * height,
      );
      gl.uniform1f(uniform("size"), mix(a.size, b.size, eased) * shorter);
      gl.uniform1f(uniform("tilt"), mix(a.tilt, b.tilt, eased));
      gl.uniform1f(uniform("travel"), linear);
      gl.uniform1f(uniform("ratio"), ratio);
      gl.uniform3f(uniform("pointer"), pointer.x, pointer.y, pointer.pull);
      gl.uniform3f(uniform("ripple"), ripple.x, ripple.y, ripple.age);
      gl.uniform3fv(uniform("mainColor"), hexToRgb(colors[0]));
      gl.uniform3fv(uniform("accentColor"), hexToRgb(colors[1]));
      // Scrolling turns the structure as well as moving it.
      gl.uniform1f(uniform("spin"), stage * 1.1);
      gl.uniform1f(uniform("assembled"), assembled);
      gl.uniform1f(uniform("energy"), energy);
      gl.uniform1f(uniform("isDark"), isDark ? 1 : 0);
      const opacity = mix(a.opacity, b.opacity, eased);
      const passes = motionQuery.matches
        ? [{ delay: 0, opacity: 1 }]
        : [...TRAILS.slice(0, quality.trails), { delay: 0, opacity: 1 }];
      const drawn = Math.min(count, Math.round(fullCount * quality.particles));
      for (const pass of passes) {
        // Everything moves faster with energy, so the trails stretch out too.
        gl.uniform1f(uniform("time"), time - pass.delay);
        gl.uniform1f(uniform("flow"), flow - pass.delay * flowSpeed());
        gl.uniform1f(uniform("opacity"), opacity * pass.opacity);
        gl.drawArrays(gl.POINTS, 0, drawn);
      }
    };

    /** Drops to a lighter version when the device can't keep up. */
    const watchSpeed = (gap: number) => {
      // Calm frames are slow on purpose, long gaps are a hidden tab, and the
      // loading page is always a bit slow.
      if (!wasBusy || gap > 250 || assembled < 0.4) return;
      lateFrames.total += gap;
      lateFrames.count += 1;
      if (lateFrames.count < 45) return;
      const average = lateFrames.total / lateFrames.count;
      lateFrames = { total: 0, count: 0 };
      if (lowerQualityIfSlow(average)) {
        quality = getQuality();
        fitCanvas();
      }
    };

    /** Returns whether the swarm needs full speed, or is just turning. */
    const frame = (now: number) => {
      watchSpeed(now - (lastTick || now));
      lastTick = now;
      const isBusy = assembled < 1 || now - lastActive < 1200;
      wasBusy = isBusy;
      // The 4 ms of slack lets frames through on screens that don't divide evenly.
      if (now - lastFrame < 1000 / MAX_FPS - 4) return isBusy;
      const dt = Math.min((now - (lastFrame || now)) / 1000, 0.05);
      lastFrame = now;
      time += dt;
      const target =
        firstStopRef.current +
        Math.max(window.scrollY, 0) / (window.innerHeight * SCREENS_PER_STOP);
      const previous = stage;
      stage = Math.max(0, mix(stage, target, 1 - Math.exp(-dt * 4.5)));
      const speed = dt > 0 ? Math.abs(stage - previous) / dt : 0;
      if (speed > 0.002) lastActive = now;
      energy = mix(energy, Math.min(speed * 0.8, 1), 1 - Math.exp(-dt * 5));
      flow += dt * flowSpeed();
      assembled = Math.min(assembled + dt / ASSEMBLE_SECONDS, 1);
      const follow = 1 - Math.exp(-dt * 12);
      pointer.x = mix(pointer.x, pointer.targetX, follow);
      pointer.y = mix(pointer.y, pointer.targetY, follow);
      pointer.pull = mix(pointer.pull, pointer.active ? 1 : 0, 1 - Math.exp(-dt * 6));
      ripple.age = Math.min(ripple.age + dt, RIPPLE_SECONDS);
      // Nothing shows behind the page loader, so don't draw there.
      if (assembled > 0) draw();
      return isBusy;
    };

    const start = () => {
      stopFrames();
      stopFrames = () => {};
      lastFrame = 0;
      lastTick = 0;
      if (motionQuery.matches) {
        // Reduced motion: one still shape that doesn't travel or react.
        stage = firstStopRef.current;
        pointer.pull = 0;
        energy = 0;
        assembled = 1;
        ripple.age = RIPPLE_SECONDS;
        draw();
      } else {
        stopFrames = onFrame(frame);
      }
    };

    const fitCanvas = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, quality.pixelRatio);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    };
    const resize = () => {
      fitCanvas();
      start();
    };

    const handleMove = (event: PointerEvent) => {
      lastActive = performance.now();
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      if (!pointer.active && pointer.pull < 0.05) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
      pointer.active = true;
    };
    const handleDown = (event: PointerEvent) => {
      handleMove(event);
      ripple.x = event.clientX;
      ripple.y = event.clientY;
      ripple.age = 0;
    };
    const release = () => {
      pointer.active = false;
    };
    const handleUp = (event: PointerEvent) => {
      // A lifted finger is gone; a mouse is still hovering.
      if (event.pointerType !== "mouse") release();
    };
    const handleLost = (event: Event) => {
      event.preventDefault();
      stopFrames();
      program = null;
    };
    const handleRestored = () => {
      setup();
      start();
    };

    setup();
    prepareId = window.setTimeout(prepareNext, 2500);
    redrawRef.current = () => {
      if (motionQuery.matches) start();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const root = document.documentElement;
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", release);
    root.addEventListener("pointerleave", release);
    motionQuery.addEventListener("change", start);
    canvas.addEventListener("webglcontextlost", handleLost);
    canvas.addEventListener("webglcontextrestored", handleRestored);

    return () => {
      stopFrames();
      window.clearTimeout(prepareId);
      redrawRef.current = null;
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", release);
      root.removeEventListener("pointerleave", release);
      motionQuery.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", handleLost);
      canvas.removeEventListener("webglcontextrestored", handleRestored);
      for (const buffer of [...buffers, seedBuffer]) gl.deleteBuffer(buffer ?? null);
      gl.deleteProgram(program);
    };
  }, []);

  // h-lvh keeps the size steady while mobile browser bars show and hide.
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-x-0 top-0 w-full h-lvh pointer-events-none"
    />
  );
}
