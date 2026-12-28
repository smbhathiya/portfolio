/**
 * Decides how much work the visual effects may do on this device. It starts from
 * a guess about the hardware and steps down if frames come late, never back up,
 * so the picture doesn't flip between levels. Very weak devices get a still, clean
 * page without any effects.
 */

export interface Quality {
  /** Share of the full number of particles. Zero means all effects are off. */
  particles: number;
  /** Faint copies drawn behind moving particles. */
  trails: number;
  /** Sharpest canvas resolution, in canvas pixels per CSS pixel. */
  pixelRatio: number;
}

const LEVELS: Quality[] = [
  { particles: 0, trails: 0, pixelRatio: 1 },
  { particles: 0.35, trails: 0, pixelRatio: 1 },
  { particles: 0.65, trails: 1, pixelRatio: 1.25 },
  { particles: 1, trails: 2, pixelRatio: 1.5 },
];

let level: number | null = null;

function guessLevel(): number {
  // Only Chromium reports memory and data saving; others count as average.
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const memory = device.deviceMemory ?? 8;
  const cores = device.hardwareConcurrency || 4;
  if (device.connection?.saveData || memory <= 1 || (memory <= 2 && cores <= 2)) {
    return 0;
  }
  if (memory <= 2 || cores <= 2) return 1;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  return isTouch || memory <= 4 || cores <= 4 ? 2 : 3;
}

function apply(next: number) {
  level = next;
  // At the two lowest levels globals.css swaps blurred glass for plain panels.
  const root = document.documentElement;
  if (next === 0) root.dataset.effects = "off";
  else if (next === 1) root.dataset.effects = "lite";
}

/** Call in the browser only. */
export function getQuality(): Quality {
  if (level === null) apply(guessLevel());
  return LEVELS[level ?? 0];
}

/** Average time between frames, in ms, that makes each level step down. */
const TOO_SLOW = [Infinity, 55, 40, 24];

/** Steps down a level if frames take this long on average. */
export function lowerQualityIfSlow(frameMs: number): boolean {
  if (level === null || frameMs < TOO_SLOW[level]) return false;
  apply(level - 1);
  return true;
}

/** For devices without a graphics chip, where even blurred glass is too much. */
export function turnEffectsOff() {
  apply(0);
}

/** Draws one frame. Returns true while it needs the next one straight away. */
type Painter = (now: number) => boolean;

const painters = new Set<Painter>();
/** Rest between calm frames; together with the screen's own pace, about 30 fps. */
const REST_MS = 28;
let rafId = 0;
let timerId = 0;

function tick(now: number) {
  let busy = false;
  for (const paint of painters) busy = paint(now) || busy;
  if (level === 0) return;
  if (busy) {
    rafId = window.requestAnimationFrame(tick);
  } else {
    timerId = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(tick);
    }, REST_MS);
  }
}

/**
 * One clock for all background effects, so they paint in the same frames. When
 * nothing is moving fast it sleeps in between, and the page costs almost nothing.
 * Returns a function that stops the painter.
 */
export function onFrame(paint: Painter): () => void {
  if (getQuality().particles === 0) return () => {};
  if (!painters.size) rafId = window.requestAnimationFrame(tick);
  painters.add(paint);
  return () => {
    painters.delete(paint);
    if (painters.size) return;
    window.cancelAnimationFrame(rafId);
    window.clearTimeout(timerId);
  };
}

const STEP_MS = 1000 / 60;

/**
 * Runs a canvas animation written as one step per 60 fps frame. It paints about
 * 30 times a second and catches up on steps in between, so the speed is the same
 * on every screen. Returns a function that stops it.
 */
export function runSteps(step: () => void): () => void {
  let last = 0;
  let owed = 0;
  return onFrame((now) => {
    owed += Math.min(now - (last || now), 100) / STEP_MS;
    last = now;
    if (owed < 1.75) return false;
    const steps = Math.round(owed);
    owed -= steps;
    for (let i = 0; i < steps; i++) step();
    return false;
  });
}
