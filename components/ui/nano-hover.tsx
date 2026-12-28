"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { useSeasonal } from "@/components/ui/seasonal-snow";
import { getQuality } from "@/lib/effects-quality";
import { getSeasonColors, type SeasonColors } from "@/lib/season-colors";

/** Cards, buttons and menu links whose edge comes alive on hover. */
const HOSTS = [
  '[class*="bg-card/"]:is([class*="rounded-2xl"], [class*="rounded-xl"])',
  '.glass[class*="rounded-xl"]',
  '[data-slot="button"]',
  "header nav a",
  ':is(a, button)[class*="rounded-full"]',
].join(", ");

interface Particle {
  /** Place along the edge, from 0 to 1. */
  place: number;
  pace: number;
  /** Distance in from the edge, in pixels. */
  inset: number;
  size: number;
  color: string;
}

/**
 * Points every half pixel around a rounded rectangle, worked out once: x, y, and
 * the direction pointing inwards.
 */
function traceEdge(w: number, h: number, r: number): Float32Array {
  const points: number[] = [];
  const line = (x: number, y: number, dx: number, dy: number, length: number) => {
    for (let at = 0; at < length; at += 0.5) {
      points.push(x + dx * at, y + dy * at, -dy, dx);
    }
  };
  const bend = (x: number, y: number, from: number) => {
    const length = (Math.PI * r) / 2;
    for (let at = 0; at < length; at += 0.5) {
      const angle = from + at / r;
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      points.push(x + cos * r, y + sin * r, -cos, -sin);
    }
  };
  line(r, 0, 1, 0, w - 2 * r);
  bend(w - r, r, -Math.PI / 2);
  line(w, r, 0, 1, h - 2 * r);
  bend(w - r, h - r, 0);
  line(w - r, h, -1, 0, w - 2 * r);
  bend(r, h - r, Math.PI / 2);
  line(0, h - r, 0, -1, h - 2 * r);
  bend(r, r, Math.PI);
  return new Float32Array(points);
}

/** Starts particles inside one element; they fade out after `leave`. */
function startParticles(host: HTMLElement, colors: SeasonColors) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.className = "nano-hover";
  canvas.setAttribute("aria-hidden", "true");
  const style = getComputedStyle(host);
  if (style.position === "static") host.style.position = "relative";
  host.dataset.nano = "";

  const width = host.clientWidth;
  const height = host.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, getQuality().pixelRatio);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  // Menu links have no corners of their own, but their highlight is a pill.
  const shortest = Math.min(width, height);
  const rounding = host.matches("nav a") ? shortest : parseFloat(style.borderTopLeftRadius) || 0;
  const corner = Math.min(rounding, shortest / 2);
  canvas.style.borderRadius = `${corner}px`;
  // First, not last: Tailwind's space-y-* spaces every child but the last.
  host.prepend(canvas);

  const around = 2 * (width + height);
  const edge = traceEdge(width, height, corner);
  const steps = edge.length / 4;
  const particles = Array.from(
    { length: Math.round(Math.min(110, 14 + around / 16)) },
    (): Particle => ({
      place: Math.random(),
      pace: (30 + Math.random() * 60) / around,
      inset: 0.8 + Math.random() ** 3 * 4,
      size: 0.8 + Math.random() ** 3 * 1.5,
      color: colors[Math.random() < 0.5 ? 0 : 1],
    }),
  );

  const mouse = { x: width / 2, y: height / 2 };
  let shown = true;
  let strength = 0;
  // Starts at one so the first trails never reach behind the edge's start.
  let time = 1;
  let lastFrame = 0;

  const frame = (now: number) => {
    const dt = Math.min((now - (lastFrame || now)) / 1000, 0.032);
    lastFrame = now;
    time += dt;
    strength += ((shown ? 1 : 0) - strength) * (1 - Math.exp(-dt * 6));
    if (!ctx || !host.isConnected || (!shown && strength < 0.02)) {
      canvas.remove();
      return;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";
    for (const { place, pace, inset, size, color } of particles) {
      const head = (Math.floor((place + pace * time) * steps) % steps) * 4;
      const tail = (Math.floor((place + pace * (time - 0.06)) * steps) % steps) * 4;
      const x = edge[head] + edge[head + 2] * inset;
      const y = edge[head + 1] + edge[head + 3] * inset;
      // Particles near the mouse shine; the far side of the edge stays quiet.
      const away = Math.hypot(x - mouse.x, y - mouse.y);
      const near = Math.exp(-((away / 170) ** 2));
      ctx.globalAlpha = strength * (0.22 + near * 0.78);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * (1 + near * 0.4);
      // Drawn as a short streak, so each particle leaves a trail.
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(
        edge[tail] + edge[tail + 2] * inset + 0.01,
        edge[tail + 1] + edge[tail + 3] * inset,
      );
      ctx.stroke();
    }
    window.requestAnimationFrame(frame);
  };
  window.requestAnimationFrame(frame);

  return {
    host,
    follow(clientX: number, clientY: number) {
      const box = host.getBoundingClientRect();
      mouse.x = clientX - box.left;
      mouse.y = clientY - box.top;
    },
    leave() {
      shown = false;
    },
  };
}

/**
 * Nano particles on hover: they run around the edge of the card or button under
 * the mouse and shine brightest near it. The inside stays clear for reading.
 */
export function NanoHover() {
  const { season, snowEnabled } = useSeasonal();
  const { resolvedTheme } = useTheme();
  const activeSeason = snowEnabled ? season : null;
  const isDark = resolvedTheme !== "light";
  const lookRef = useRef({ season: activeSeason, isDark });

  useEffect(() => {
    lookRef.current = { season: activeSeason, isDark };
  }, [activeSeason, isDark]);

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let current: ReturnType<typeof startParticles> | null = null;

    const colorsFor = (host: HTMLElement): SeasonColors => {
      const look = lookRef.current;
      // Solid buttons are light on dark pages and dark on light ones.
      const onDark = host.matches(".bg-primary") ? !look.isDark : look.isDark;
      return getSeasonColors(look.season, onDark);
    };
    const leave = () => {
      current?.leave();
      current = null;
    };
    const handleMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const next =
        event.pointerType === "mouse"
          ? (target?.closest<HTMLElement>(HOSTS) ?? null)
          : null;
      if (next !== (current?.host ?? null)) {
        leave();
        if (next && getQuality().particles > 0) current = startParticles(next, colorsFor(next));
      }
      current?.follow(event.clientX, event.clientY);
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", handleMove, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", leave);
      leave();
    };
  }, []);

  return null;
}
